import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url)
		const secret = searchParams.get('secret')
		const path = searchParams.get('path')
		const tag = searchParams.get('tag')

		// Verify the secret to prevent unauthorized access
		if (secret !== process.env.REVALIDATE_SECRET) {
			return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
		}

		// Revalidate specific path if provided
		if (path) {
			revalidatePath(path)
		}

		// Revalidate specific tag if provided
		if (tag) {
			revalidateTag(tag)
		}

		// If no specific path or tag, revalidate common paths
		if (!path && !tag) {
			// Revalidate main pages
			revalidatePath('/')
			revalidatePath('/blog')
			revalidatePath('/courses')
			revalidatePath('/events')
			revalidatePath('/faqs')
			revalidatePath('/reviews')
			revalidatePath('/schools')
			revalidatePath('/venues')
			
			// Revalidate all Sanity content and blog-specific content
			revalidateTag('sanity')
			revalidateTag('blog-posts')
		}

		return NextResponse.json({ 
			revalidated: true, 
			now: Date.now()
		})
	} catch (err) {
		console.error('Error revalidating:', err)
		return NextResponse.json({ message: 'Error revalidating' }, { status: 500 })
	}
}
