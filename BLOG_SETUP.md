# Blog System Setup Guide

## Overview

This blog system integrates with your Sanity CMS backend to display blog posts on your frontend. All blog management is done through Sanity Studio - no admin interface needed in the frontend.

## How It Works

1. **Content Management**: Create and manage blog posts in your Sanity Studio
2. **Frontend Display**: Blog posts automatically appear on your website
3. **Real-time Updates**: Changes in Sanity are reflected on the frontend

## Sanity Schema Setup

Make sure your Sanity backend has these schemas configured:

### 1. Blog Post Schema (`blogPost`)
```javascript
export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    // title (string, optional)
    // slug (slug, optional)
    // publishedAt (datetime, optional)
    // author (reference to author, optional)
    // mainImage (image, optional)
    // excerpt (text, optional)
    // categories (array of references to blogCategory, optional)
    // tags (array of references to blogTag, optional)
    // body (array of blocks, optional)
  ]
})
```

### 2. Blog Category Schema (`blogCategory`)
```javascript
export default defineType({
  name: 'blogCategory',
  title: 'Blog Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      // Note: All fields are optional in the generated types
    }),
  ],
})
```

### 3. Blog Tag Schema (`blogTag`)
```javascript
export default defineType({
  name: 'blogTag',
  title: 'Blog Tag',
  type: 'document',
  fields: [
    // name (string, optional)
    // slug (slug, optional)
    // description (text, optional)
  ],
})
```

### 4. Author Schema (`author`)
```javascript
export default defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      // Note: All fields are optional in the generated types
    }),
  ],
})
```

### 5. Blog Grid Block (`blogGrid`)
```javascript
export default defineType({
  name: 'blogGrid',
  title: 'Blog Grid',
  type: 'object',
  fields: [
    // heading (string, optional)
    // subtitle (string, optional)
    // paragraph (string, optional)
    // blogPosts (array of references to blogPost, optional)
    // fillerText (string, optional)
    // buttonText (string, optional)
  ],
})
```

## Frontend Pages

### 1. Blog Listing Page (`/blog`)
- Displays all blog posts in a grid layout
- Shows title, excerpt, author, date, and categories
- Includes pagination
- Responsive design

### 2. Individual Blog Post (`/blog/[slug]`)
- Displays full blog post content
- Shows author, date, categories, and tags
- Renders rich text content with images
- Includes navigation back to blog listing

### 3. Debug Page (`/debug-blog`)
- Test page to verify Sanity integration
- Shows all blog posts and their data
- Helps troubleshoot connection issues

## Environment Variables

Make sure these are set in your `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_TOKEN=your_token
NEXT_PUBLIC_SANITY_STUDIO_URL=https://your-studio.sanity.studio
```

## Usage Instructions

### 1. Create Blog Content in Sanity
1. Go to your Sanity Studio
2. Navigate to "Blog Management" section
3. Create authors, categories, and tags first
4. Create blog posts with all required fields
5. Set the `publishedAt` date
6. Publish your content

### 2. View on Frontend
1. Visit `/blog` to see all posts
2. Click on any post to read the full content
3. Use `/debug-blog` to verify everything is working

### 3. Customize Display
- Modify `src/app/blog/page.tsx` to change the listing layout
- Update `src/features/blocks/blog/[slug]/page.tsx` for individual post styling
- Adjust `src/features/blocks/blog/blogs/BlogGridBlock.tsx` for grid components

## Features

- ✅ **Automatic Integration**: Posts from Sanity appear automatically
- ✅ **Rich Content**: Supports text, images, and formatting
- ✅ **Categories & Tags**: Organize content with categories and tags
- ✅ **Author Attribution**: Show author information
- ✅ **Responsive Design**: Works on all devices
- ✅ **SEO Friendly**: Proper meta tags and structure
- ✅ **Static Generation**: Fast loading with Next.js SSG

## Troubleshooting

### No Blog Posts Showing
1. Check `/debug-blog` page
2. Verify Sanity project ID and dataset
3. Ensure blog posts are published in Sanity
4. Check that document type is "blogPost"

### Images Not Loading
1. Verify Sanity image configuration
2. Check image asset references
3. Ensure proper image URLs in queries

### Type Errors
1. Run `npm run build` to check for TypeScript errors
2. Verify Sanity types are up to date
3. Check that all required fields are present

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify your Sanity configuration
3. Test the `/debug-blog` page
4. Ensure all environment variables are set correctly

This system provides a complete blog solution that integrates seamlessly with your existing Sanity CMS setup.
