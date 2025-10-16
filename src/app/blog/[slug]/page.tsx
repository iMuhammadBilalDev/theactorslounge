import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { buildImage } from '@/util/buildImage'
import Image from 'next/image'
import { format } from 'date-fns'
import type { BlogPost } from '@/lib/sanity.types'
import {
	getAllBlogPostSlugs,
	getBlogPostBySlug,
} from '@/features/blocks/blog/blog.queries'
import { SiteHeaderBlock } from '@/features/blocks/site-header/SiteHeaderBlock'
import { SiteFooterBlock } from '@/features/blocks/site-footer/SiteFooterBlock'
import { BreadcrumbBar } from '@/features/navigation'
import { Container } from '@/ui/container'

export async function generateStaticParams() {
	const slugs = await getAllBlogPostSlugs()
	return slugs.map((slug: string) => ({ slug }))
}

export default async function BlogPostPage({
	params,
}: {
	params: { slug: string }
}) {
	const post: BlogPost | null = await getBlogPostBySlug(params.slug)

	if (!post) notFound()

	const breadcrumbs = [
		{
			_type: 'link' as const,
			label: 'Blog',
			type: 'external' as const,
			external: '/blog',
		},
	]

	return (
		<>
			<SiteHeaderBlock />
			<BreadcrumbBar
				crumbs={breadcrumbs}
				theme="light-alt"
				currentPageTitle={post.title || 'Blog Post'}
			/>
			<Container theme="light">
				<header className="mb-12 text-center">
					<h1 className="text-4xl font-bold text-black md:text-5xl">
						{post.title || 'Untitled'}
					</h1>

					{post.categories && post.categories.length > 0 && (
						<div className="mb-6 flex flex-wrap justify-center gap-2">
							{post.categories.map((category, index) => (
								<span
									key={index}
									className="rounded-full bg-burgundy-100 px-3 py-1 text-sm text-burgundy-800"
								>
									{(category as any)?.name || 'Unnamed Category'}
								</span>
							))}
						</div>
					)}
				</header>

				<div className="mx-auto max-w-4xl flex-1">
					{post.mainImage && (
						<div className="mb-4">
							<Image
								src={`${buildImage(post.mainImage)?.maxWidth(1200).quality(85).url() || ''}`}
								alt={post.mainImage.alt || post.title || 'Blog image'}
								width={1200}
								height={600}
								className="h-auto w-full rounded-lg shadow-lg"
							/>
						</div>
					)}

					{post.publishedAt && (
						<div className="mb-8">
							<p className="text-sm text-gray-600">
								Published on{' '}
								{format(new Date(post.publishedAt), 'MMMM d, yyyy')}
							</p>
						</div>
					)}

					<article className="prose prose-lg max-w-none">
						<PortableText
							value={post.body || []}
							components={{
								types: {
									image: ({ value }) => {
										const imageUrl = buildImage(value)?.maxWidth(1200).quality(85).url()
										if (!imageUrl) return null
										return (
											<div className="my-8">
												<Image
													src={imageUrl}
													alt={value.alt || 'Blog image'}
													width={1200}
													height={600}
													className="h-auto w-full rounded-lg shadow-lg"
												/>
												{value.caption && (
													<p className="mt-2 text-center text-sm italic text-gray-600">
														{value.caption}
													</p>
												)}
											</div>
										)
									},
								},
								block: {
									h1: ({ children }) => (
										<h1 className="mb-6 mt-8 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
											{children}
										</h1>
									),
									h2: ({ children }) => (
										<h2 className="mb-5 mt-7 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
											{children}
										</h2>
									),
									h3: ({ children }) => (
										<h3 className="mb-4 mt-6 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
											{children}
										</h3>
									),
									h4: ({ children }) => (
										<h4 className="mb-3 mt-5 text-xl font-bold leading-tight text-gray-900 md:text-2xl">
											{children}
										</h4>
									),
									h5: ({ children }) => (
										<h5 className="mb-2 mt-4 text-right text-lg font-bold leading-tight text-gray-900 md:text-xl">
											{children}
										</h5>
									),
									h6: ({ children }) => (
										<h6 className="mb-2 mt-3 text-base font-bold leading-tight text-gray-900 md:text-lg">
											{children}
										</h6>
									),
									normal: ({ children }) => (
										<p className="mb-4 text-lg leading-relaxed text-gray-700">
											{children}
										</p>
									),
									blockquote: ({ children }) => (
  <blockquote className="bg-gray-100 my-4 border-l-4 border-burgundy-500 px-4 py-4 text-lg italic leading-relaxed text-gray-700">
    {children}
  </blockquote>
),

								},
								list: {
									bullet: ({ children }) => (
										<ul className="mb-4 list-inside list-disc space-y-2 text-lg text-gray-700">
											{children}
										</ul>
									),
									number: ({ children }) => (
										<ol className="mb-4 list-inside list-decimal space-y-2 text-lg text-gray-700">
											{children}
										</ol>
									),
								},
								listItem: {
									bullet: ({ children }) => (
										<li className="ml-4 leading-relaxed">{children}</li>
									),
									number: ({ children }) => (
										<li className="ml-4 leading-relaxed">{children}</li>
									),
								},
								marks: {
									strong: ({ children }) => (
										<strong className="px-1 font-bold text-gray-900">
											{children}
										</strong>
									),
									em: ({ children }) => (
										<em className="bg-green-100 px-1 italic text-gray-800">
											{children}
										</em>
									),
									code: ({ children }) => (
										<code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-800">
											{children}
										</code>
									),
									underline: ({ children }) => (
										<u className="underline">{children}</u>
									),
									'strike-through': ({ children }) => (
										<del className="text-gray-500 line-through">{children}</del>
									),
									link: ({ value, children }) => (
										<a
											href={value?.href}
											className="text-burgundy-500 underline transition-colors hover:text-burgundy-600 hover:no-underline"
											target={value?.blank ? '_blank' : '_self'}
											rel={value?.blank ? 'noopener noreferrer' : undefined}
										>
											{children}
										</a>
									),
								},
							}}
						/>
					</article>

					{post.tags && post.tags.length > 0 && (
						<div className="mt-12 border-t border-gray-200 pt-8">
							<h3 className="mb-4 text-lg font-semibold text-gray-900">Tags</h3>
							<div className="flex flex-wrap gap-2">
								{post.tags.map((tag, index) => (
									<span
										key={index}
										className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
									>
										#{(tag as any)?.name || 'Unnamed Tag'}
									</span>
								))}
							</div>
						</div>
					)}
				</div>
			</Container>
			<SiteFooterBlock useDefaultContent={true} />
		</>
	)
}
