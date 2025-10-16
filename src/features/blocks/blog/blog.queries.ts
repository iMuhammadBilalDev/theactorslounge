import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { BlogPost } from '@/lib/sanity.types'

// Fetch all published blog posts
export async function getAllBlogPosts(limit = 10, offset = 0): Promise<BlogPost[]> {
  try {
    const query = groq`*[_type == "blogPost" && publishedAt <= now()] | order(publishedAt desc) [$offset...$limit] {
      _id,
      _type,
      _createdAt,
      _updatedAt,
      title,
      slug,
      excerpt,
      mainImage {
        asset-> {
          _id,
          url
        },
        alt
      },
      author-> { name },
      categories[]-> { name },
      tags[]-> { name, slug },
      publishedAt,
      body
    }`

    const blogs = await fetchSanity<BlogPost[]>(query, { 
      params: { limit, offset },
      tags: ['blog-posts', 'sanity']
    })
    return blogs || []
  } catch (error) {
    console.error('Error fetching all blog posts:', error)
    return []
  }
}

// Fetch featured blog posts
export async function getFeaturedBlogPosts(limit = 5): Promise<BlogPost[]> {
  const query = groq`*[_type == "blogPost" && publishedAt <= now()] | order(publishedAt desc) [0...$limit] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    excerpt,
    mainImage,
    author-> { name },
    categories[]-> { name },
    tags[]-> { name, slug },
    publishedAt,
    body
  }`

  try {
    const blogs = await fetchSanity<BlogPost[]>(query, { params: { limit } })
    return blogs || []
  } catch (error) {
    console.error('Error fetching featured blog posts:', error)
    return []
  }
}

// Fetch a single blog post by slug
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const query = groq`*[_type == "blogPost" && slug.current == $slug && publishedAt <= now()][0] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    excerpt,
    mainImage {
      asset-> {
        _id,
        url
      },
      alt
    },
    author-> { name },
    categories[]-> { name },
    tags[]-> { name, slug },
    publishedAt,
    body
  }`

  try {
    const post = await fetchSanity<BlogPost>(query, { 
      params: { slug },
      tags: ['blog-posts', 'sanity']
    })
    return post || null
  } catch (error) {
    console.error(`Error fetching blog post by slug ${slug}:`, error)
    return null
  }
}

// Fetch blog posts by category
export async function getBlogPostsByCategory(categorySlug: string, limit = 10): Promise<BlogPost[]> {
  const query = groq`*[_type == "blogPost" && references(*[_type == "blogCategory" && slug.current == $categorySlug]._id) && publishedAt <= now()] | order(publishedAt desc) [0...$limit] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    excerpt,
    mainImage,
    author-> { name },
    categories[]-> { name },
    tags[]-> { name, slug },
    publishedAt,
    body
  }`

  try {
    const blogs = await fetchSanity<BlogPost[]>(query, { params: { categorySlug, limit } })
    return blogs || []
  } catch (error) {
    console.error(`Error fetching blog posts by category ${categorySlug}:`, error)
    return []
  }
}

// Fetch blog posts by tag
export async function getBlogPostsByTag(tagSlug: string, limit = 10): Promise<BlogPost[]> {
  const query = groq`*[_type == "blogPost" && references(*[_type == "blogTag" && slug.current == $tagSlug]._id) && publishedAt <= now()] | order(publishedAt desc) [0...$limit] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    excerpt,
    mainImage,
    author-> { name },
    categories[]-> { name },
    tags[]-> { name, slug },
    publishedAt,
    body
  }`

  try {
    const blogs = await fetchSanity<BlogPost[]>(query, { params: { tagSlug, limit } })
    return blogs || []
  } catch (error) {
    console.error(`Error fetching blog posts by tag ${tagSlug}:`, error)
    return []
  }
}

// Search blog posts
export async function searchBlogPosts(searchTerm: string, limit = 10): Promise<BlogPost[]> {
  const query = groq`*[_type == "blogPost" && publishedAt <= now() && (title match $searchTerm || excerpt match $searchTerm || body[].children[].text match $searchTerm)] | order(publishedAt desc) [0...$limit] {
    _id,
    _type,
    _createdAt,
    _updatedAt,
    title,
    slug,
    excerpt,
    mainImage,
    author-> { name },
    categories[]-> { name },
    tags[]-> { name, slug },
    publishedAt,
    body
  }`

  try {
    const blogs = await fetchSanity<BlogPost[]>(query, { params: { searchTerm: `*${searchTerm}*`, limit } })
    return blogs || []
  } catch (error) {
    console.error(`Error searching blog posts for "${searchTerm}":`, error)
    return []
  }
}

// Get all blog post slugs for static generation
export async function getAllBlogPostSlugs(): Promise<string[]> {
  const query = groq`*[_type == "blogPost" && publishedAt <= now()].slug.current`

  try {
    const slugs = await fetchSanity<string[]>(query, { tags: ['blog-posts', 'sanity'] })
    return slugs || []
  } catch (error) {
    console.error('Error fetching blog post slugs:', error)
    return []
  }
}

// Get recent blog posts
export async function getRecentBlogPosts(limit = 5): Promise<BlogPost[]> {
  return getAllBlogPosts(limit, 0)
}

// Get blog post count
export async function getBlogPostCount(): Promise<number> {
  const query = groq`count(*[_type == "blogPost" && publishedAt <= now()])`

  try {
    const count = await fetchSanity<number>(query)
    return count || 0
  } catch (error) {
    console.error('Error fetching blog post count:', error)
    return 0
  }
}