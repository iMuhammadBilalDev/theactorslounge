import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { Site as SiteType } from '@/lib/sanity.types'

import { SiteHeaderBlock } from '@/features/blocks/site-header'
import { SiteFooterBlock } from '@/features/blocks/site-footer'
import { MobileNav } from '@/features/navigation/mobile-nav'
import AuthenticatedLayout from './AuthenticatedLayout' 

const getSiteDocument = async () => {
  return await fetchSanity<SiteType>(
    groq`*[
        _type == 'site' &&
        main == true
      ][0]`,
  )
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const siteDoc: SiteType = await getSiteDocument()

  return (
    <AuthenticatedLayout>
      <div id="js-slideincanvas-containerwrap">
        <MobileNav siteDoc={siteDoc} />
        <div id="js-slideincanvas-pagewrap">
          <SiteHeaderBlock />
          <main className='min-h-[40vh]'>{children}</main>
        </div>
        <SiteFooterBlock useDefaultContent={true} />
      </div>
    </AuthenticatedLayout>
  )
}
