import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url)
		const secret = searchParams.get('secret')
		const slug = searchParams.get('slug')

		// Verify the secret to prevent unauthorized access
		if (secret !== process.env.REVALIDATE_SECRET) {
			return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
		}

		// Revalidate blog-specific content
		revalidateTag('blog-posts')
		revalidateTag('sanity')
		
		// Revalidate blog pages
		revalidatePath('/blog')
		
		// Revalidate specific blog post if slug provided
		if (slug) {
			revalidatePath(`/blog/${slug}`)
		}

		return NextResponse.json({ 
			revalidated: true, 
			now: Date.now()
		})
	} catch (err) {
		console.error('Error revalidating blog content:', err)
		return NextResponse.json({ message: 'Error revalidating blog content' }, { status: 500 })
	}
}
