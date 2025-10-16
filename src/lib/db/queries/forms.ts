import { prisma } from '@/lib/db'
import type { Prisma } from '@/lib/db'

type FormState = Record<string, any>

export class FormSubmissionStore {
	static async create(formType: string, formData: FormState): Promise<void> {
		// Remove sensitive fields before storing in database
		const { password, passwordConfirm, ...secureData } = formData
		
		const jsonData: Prisma.InputJsonValue = secureData as Prisma.InputJsonValue
		const dbData = {
			formType,
			email: formData.email,
			formData: jsonData,
		}
		try {
			await prisma.formSubmission.create({ data: dbData })
		} catch (error) {
			console.error('Failed to create form submission:', error)
			throw new Error('Database operation failed')
		}
	}
}
