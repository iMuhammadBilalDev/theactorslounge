import { buildImage } from '@/util/buildImage'
import Link from 'next/link'
import type { BlogPost } from '@/lib/sanity.types'
import { getAllBlogPosts } from '@/features/blocks/blog/blog.queries'
import { SiteHeaderBlock } from '@/features/blocks/site-header/SiteHeaderBlock'
import { SiteFooterBlock } from '@/features/blocks/site-footer/SiteFooterBlock'
import { BreadcrumbBar } from '@/features/navigation'
import { Container } from '@/ui/container'

interface BlogPageProps {
	searchParams: { [key: string]: string | string[] | undefined }
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
	const page = parseInt((searchParams.page as string) || '1')
	const selectedAuthor = (searchParams.author as string) || 'all'
	const limit = 12
	const offset = (page - 1) * limit

	let allBlogs: BlogPost[] = []
	try {
		allBlogs = await getAllBlogPosts(50, 0)
	} catch (error) {
		console.error('Error fetching blog posts:', error)
	}

	if (!Array.isArray(allBlogs)) {
		console.error('Invalid blogs data format:', allBlogs)
		allBlogs = []
	}

	const authors = Array.from(
		new Set(allBlogs.map((blog) => (blog.author as any)?.name).filter(Boolean)),
	)

	let filteredBlogs = allBlogs
	if (selectedAuthor !== 'all') {
		filteredBlogs = allBlogs.filter(
			(blog) => (blog.author as any)?.name === selectedAuthor,
		)
	}

	const blogs = filteredBlogs.slice(offset, offset + limit)

	return (
		<>
			<SiteHeaderBlock />
			<BreadcrumbBar theme="light-alt" currentPageTitle="Blog" />
			<Container theme="light">
				<div className="flex-1">
					{/* Page Header */}
					<div className="mb-16 text-center">
						<h1 className="mb-2 text-sm font-normal uppercase tracking-wide text-burgundy-500">
							Blog
						</h1>
						<h1 className="mb-4 text-4xl font-bold text-black">
							All the latest from The Actor's Lounge
						</h1>
						<p className="mx-auto max-w-3xl text-base text-black">
							Stay tuned for all our latest news and stories. Keep up to date with our student successes, hear from our talented tutors and find out more about what it's like to be a part of our friendly community.
						</p>
					</div>

					{/* Blog Posts */}
					{blogs.length > 0 ? (
						<div className="grid grid-cols-1 gap-8 px-[5%] md:grid-cols-2 lg:grid-cols-3">
							{blogs.map((blog) => (
								<Link
									key={blog._id}
									href={`/blog/${blog.slug?.current}`}
									className="group flex h-full w-full hover:no-underline"
								>
									<div className="light-alt:bg-sand-800 h-[500px] w-full select-none flex-col items-start justify-between rounded-md transition-all duration-300 hover:opacity-80">
										{/* Image */}
										{blog.mainImage ? (
											<div className="h-[260px] overflow-hidden md:h-[160px] lg:h-[260px]">
												<img
												src={`${buildImage(blog.mainImage)?.maxWidth(600).quality(80).url() || ''}`}
													alt={blog.mainImage.alt || blog.title || ''}
													className="h-full w-full object-cover rounded-small"
												/>
											</div>
										) : (
											<div className="flex h-[260px] w-full items-center justify-center bg-gray-200 md:h-[160px] lg:h-[260px]">
												<span className="text-lg text-gray-400">No Image</span>
											</div>
										)}

										{/* Content */}
										<div className="h-full w-full py-4">
											{/* Title */}
											<h3 className="mt-4 no-underline">
												{blog.title || 'Untitled'}
											</h3>

											{/* Excerpt */}
											<p className="mb-2 text-sm text-foreground">
												{blog.excerpt ||
													(blog.body?.[0] as any)?.children?.[0]?.text ||
													'Read more about this topic...'}
											</p>

											{/* Read More Button */}
											<div className="flex items-center">
												<span className="text-sm text-primary">
													READ MORE
												</span>
												<svg
													className="ml-1 h-4 w-4"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M9 5l7 7-7 7"
													/>
												</svg>
											</div>
										</div>
									</div>
								</Link>
							))}
						</div>
					) : (
						<div className="py-20 text-center">
							<p className="mb-4 text-xl text-gray-500">No blog posts found.</p>
							<p className="text-gray-400">Check back soon for new content!</p>
						</div>
					)}

					{/* Pagination */}
					{filteredBlogs.length > limit && (
						<div className="mt-16 flex justify-center">
							<div className="flex gap-4">
								{page > 1 && (
									<Link
										href={`/blog?page=${page - 1}${selectedAuthor !== 'all' ? `&author=${encodeURIComponent(selectedAuthor)}` : ''}`}
										className="rounded-lg border border-gray-300 px-6 py-3 transition-colors hover:bg-gray-50"
									>
										Previous
									</Link>
								)}
								{filteredBlogs.length > offset + limit && (
									<Link
										href={`/blog?page=${page + 1}${selectedAuthor !== 'all' ? `&author=${encodeURIComponent(selectedAuthor)}` : ''}`}
										className="rounded-lg bg-burgundy-500 px-6 py-3 text-white transition-colors hover:bg-burgundy-600"
									>
										Next
									</Link>
								)}
							</div>
						</div>
					)}
				</div>
			</Container>
			<SiteFooterBlock useDefaultContent={true} />
		</>
	)
}
