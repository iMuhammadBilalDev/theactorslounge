'use server'

import { prisma } from '@/lib/db'
import { createClient } from '../../../../utils/supabase/server'

const retryOperation = async (operation, retries = 3, delay = 1000) => {
	for (let attempt = 1; attempt <= retries; attempt++) {
		try {
			return await operation()
		} catch (error) {
			if (attempt === retries)
				throw new Error('Something went wrong. Please try again later.')
			await new Promise((res) => setTimeout(res, delay))
		}
	}
}

const handleAuth = async (user, formData, personId) => {
	const supabase = await createClient()

	console.log('Starting authentication process', {
		email: formData.email,
		hasExistingUser: Object.keys(user).length > 0,
		personId: personId
	})

	// Existing logged-in user -> just update profile
	if (Object.keys(user).length > 0) {
		console.log('Updating existing user profile', {
			email: formData.email,
			firstName: formData.firstName,
			lastName: formData.lastName,
			personId: personId
		})
		
		try {
			const updateData = {
				firstName: formData.firstName,
				lastName: formData.lastName,
				...(personId && { pipedrivePersonId: JSON.stringify(personId) }),
			}

			const updateUserData = await retryOperation(() =>
				prisma.user.update({
					where: { email: formData.email },
					data: updateData,
					select: {
						id: true,
						firstName: true,
						lastName: true,
						pipedrivePersonId: true,
					},
				}),
			)

			console.log('User profile updated successfully', {
				userId: updateUserData.id,
				firstName: updateUserData.firstName,
				lastName: updateUserData.lastName
			})
			return { success: 'User updated successfully!' }
		} catch (error) {
			console.error('Prisma User Update Error:', {
				error: error,
				email: formData.email,
				updateData: updateData
			})
			return { error: 'Something went wrong. Please try again later.' }
		}
	} else {
		//find the user with email in the database
		console.log('Looking up user in database', {
			email: formData.email.toLowerCase()
		})
		
		const userFromDb = await prisma.user.findUnique({
			where: { email: formData.email.toLowerCase() },
		})

		if (userFromDb) {
			console.log('User found in database, attempting login', {
				userId: userFromDb.id,
				email: formData.email
			})
			
			//try sign in
			const { data: loggedInUser, error: loginError } =
				await supabase.auth.signInWithPassword({
					email: formData.email,
					password: formData.password,
				})
			//if credentials are valid, login the user
			if (loggedInUser?.user) {
				console.log('User login successful', {
					userId: loggedInUser.user.id,
					email: loggedInUser.user.email
				})
				return { success: 'User signed up and logged in successfully!' }
			} else if (loginError) {
				// If login fails, throw an error -> in this case password is incorrect for the existing user
				console.error('Login error from handleAuth:', {
					error: loginError,
					email: formData.email
				})
				return { error: 'Invalid Credentials! User already registered.' }
			}
		} else {
			console.log('User not found in database, creating new user', {
				email: formData.email,
				firstName: formData.firstName,
				lastName: formData.lastName,
				personId: personId
			})
			
			// If user doesn't exist, create a new user in the database
			try {
				await retryOperation(() =>
					prisma.user.create({
						data: {
							id: crypto.randomUUID(),
							email: formData.email.toLowerCase(),
							firstName: formData.firstName,
							lastName: formData.lastName,
							pipedrivePersonId: JSON.stringify(personId),
						},
					}),
				)
				console.log('User created successfully in database')
			} catch (error) {
				console.error('User create error:', {
					error: error,
					email: formData.email,
					firstName: formData.firstName,
					lastName: formData.lastName
				})
				return { error: 'Something went wrong. Please try again later' }
			}

			// Sign up user in Supabase Auth
			console.log('Creating user in Supabase Auth')
			const { data: createUserData } = await retryOperation(
				async () =>
					await supabase.auth.admin.createUser({
						email: formData.email,
						password: formData.password,
						email_confirm: true, // instantly confirm email
					}),
			)

			// If sign up successful, log them in
			if (createUserData?.user) {
				console.log('Supabase user created successfully, attempting login', {
					userId: createUserData.user.id,
					email: createUserData.user.email
				})
				
				const { error } = await supabase.auth.signInWithPassword({
					email: formData.email,
					password: formData.password,
				})
				if (error) {
					console.error('Login after user creation failed:', {
						error: error,
						email: formData.email
					})
					return { error: 'Internal Server Error. Please Sign In again.' }
				}

				console.log('User signed up and logged in successfully:', {
					userId: createUserData.user.id,
					email: createUserData.user.email,
					firstName: formData.firstName,
					lastName: formData.lastName
				})
				return { success: 'User signed up and logged in successfully!' }
			}
		}
	}
}

export default handleAuth
