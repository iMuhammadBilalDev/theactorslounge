import { fetchSanity, groq } from '@/lib/sanity/fetch'
// import Modules from '../../thirdparty/sanitystarter/modules'
import type { Page } from '@/lib/sanity.types'
import { Container } from '@/ui/container'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'

export default async function NotFound() {
	const page = await get404()
	if (!page)
		return (
			<Container>
				<h1>Page not found</h1>
				<p>Sorry, the page your are looking for could not be found.</p>
				<Button as={Link} href="/" color="primary" radius="sm" className="mt-8">
					Return to home page
				</Button>
			</Container>
		)
	// return <Modules modules={page?.modules} />
	// return <></>
}

export async function generateMetadata() {
	return await get404()
	// return (await get404())?.metadata
}

async function get404() {
	return await fetchSanity<Page>(
		groq`*[_type == 'page' && metadata.slug.current == '404'][0]{
			...,
			modules[]{
				...,
				ctas[]{
					...,
					link{
						...,
						internal->{ title, metadata }
					}
				}
			}
		}`,
		{
			tags: ['404'],
		},
	)
}
