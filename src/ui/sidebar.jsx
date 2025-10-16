import Image from 'next/image';
import { Link } from '@nextui-org/link';

const Sidebar = ({ title, subTitle }) => {
  return (
    <div className="w-full lg:h-screen max-h-screen overflow-y-hidden flex flex-col gap-y-8 shadow-sm dark md:flex md:max-w-[18rem] lg:max-w-[22.375rem] dark:bg-background">
      <div className="flex flex-col items-center px-6 py-6 md:h-screen lg:pb-6 lg:pt-12">
        <div className='flex flex-col justify-between gap-10 md:gap-6 md:h-full'>
          <div className="align-center flex flex-row gap-y-6 md:flex-col">
            <Link href="/" className="md:ml-6">
              <Image
                src="/Logo_TAL_white.png"
                alt="The Actor's Lounge"
                width="100"
                height="101"
              />
            </Link>
            <div className="flex w-full flex-col items-start justify-center gap-y-8 px-3 md:flex-1">
              <div className="flex flex-col gap-y-6">
                <h1 className="mb-0 flex select-none gap-x-2 px-3 text-3xl md:text-5xl">
                  {title ? title : "Login"}
                </h1>
              </div>
              <p className='hidden md:block'>
                {subTitle ? subTitle : "Log in to explore exclusive features and personalised content"}
              </p>
            </div>
          </div>
          <p className="mb-0 hidden text-xs text-foreground/50 md:block">
            We work with reputable industry-leading partners to process payments
            and secure your personal information. We do not share any of your
            details with third-party sellers.{' '}
            <Link href="/privacy" target="_blank" className="text-xs">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar