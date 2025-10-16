'use client'

import React from 'react'
import { Image } from '@nextui-org/image'
import { Accordion, AccordionItem } from '@nextui-org/accordion'
import { Container } from '@/ui/container'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'

interface AccordionProps {
	title: string
	children: React.ReactNode
	defaultOpen?: boolean
}

const contentTable = {
	welcome: 'Welcome message',
	lesson: 'First lesson',
	tutor: 'Your tutor',
	contact: 'Keeping in touch',
	attendance: 'Attendance',
	structure: 'Session structure',
	outside: 'Outside of classes',
	showcase: 'Showcase weekend',
	opportunities: 'Additional opportunities',
	emotional: 'Emotional wellbeing',
	support: 'Support & safeguarding',
	physical: 'Physical wellbeing',
	conduct: 'Code of conduct',
	progression: 'Student progression',
	spotlight: 'What is Spotlight?',
	more: 'Want to know more?',
}

export default function TALHandbook() {
	return (
		<div>
			<section className="mx-auto grid max-w-4xl grid-cols-1 divide-burgundy-500 px-4 md:px-0 py-8 md:py-16 md:grid-cols-2 md:divide-x">
				<div className="col-span-1">
					<Image
						src="/logo.png"
						width={260}
						radius="none"
						alt=""
						className="mb-12"
					/>
					<h1 className="md:pl-12 md:text-[6rem] font-medium leading-none text-burgundy-500 md:[writing-mode:sideways-lr]">
						STUDENT <br /> HANDBOOK
					</h1>
				</div>
				<div className="flex w-full flex-col">
					<div className="flex-1 md:pb-8 md:pl-8">
						<Image
							src="/images/handbook/cover.jpg"
							radius="none"
							alt=""
							className="h-full w-full object-cover object-center"
							removeWrapper={true}
						/>
					</div>
					<hr className="w-4/5 border-primary hidden md:block" />
					<h2 className="px-0 py-4 md:px-4 text-2xl capitalize text-primary mb-0 text-center md:text-left">
						WELCOME TO THE <br className="hidden md:block" /> ACTOR’S LOUNGE
					</h2>
				</div>
			</section>

			<section className="bg-burgundy-500 px-4 md:px-16 py-8 md:py-16" id="welcome">
				<div className="mx-auto max-w-4xl">
					<h2 className="border-l-2 pl-4 font-medium text-white">
						Welcome to The Actor’s Lounge
					</h2>
					<div className="mt-8">
						<p className="mt-4 text-white">
							It’s the beginning of a new term and we’re so glad that you’re
							joining us. Whether you are a returning student or new to The
							Actor’s Lounge (TAL), we wish you a warm welcome. There’s always a
							real buzz of excitement as we get ready for the weeks ahead and
							we’re so pleased you’ll be part of it.
						</p>
						<p className="mt-4 text-white">
							This handbook contains everything you need to get started,
							including lots of useful information about how our courses run.
						</p>
						<p className="mt-4 text-white">
							Please take a little time to read through and we hope this will
							give you a clear sense of who we are and how we work. If you have
							any questions, we’re always happy to help - just drop us an email
							at{' '}
							<a
								href="mailto:act@theactorslounge.co.uk"
								className="font-medium text-white"
							>
								act@theactorslounge.co.uk
							</a>{' '}
							and we’ll get back to you as soon as possible.
						</p>
					</div>
					<div className="flex flex-col md:flex-row gap-4 md:gap-16">
						<div className="height-full flex md:w-2/3 flex-col justify-between">
							<p className="text-white">
								We are so excited to have you with us this term as the TAL
								family continues to grow across the UK. Wishing you a wonderful
								start and an inspiring journey ahead!
							</p>
							<div>
								<p className="text-white">With warmest wishes</p>
								<div className="w-full rounded bg-white p-4 text-lg font-medium text-primary">
									<div>Abigail Boyd</div>
									<div>Founder & CEO</div>
								</div>
							</div>
						</div>
						<div className="md:w-1/3">
							<Image
								src="/abigail.jpeg"
								radius="none"
								alt=""
								className="h-full w-full object-cover"
								removeWrapper={true}
							/>
						</div>
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-4xl px-4 md:px-0 py-8 md:py-16">
				<h2 className="border-l-2 border-primary pl-4 font-medium text-primary">
					Table of Contents
				</h2>
				<div className="mt-8 grid grid-cols-2 gap-6">
					{Object.entries(contentTable).map(([key, label], index) => (
						<a
							key={key}
							href={`#${key}`}
							className="block text-primary hover:no-underline"
						>
							<div className="text-xl font-medium leading-tight">
								{String(index + 1).padStart(2, '0')}
							</div>
							<div className="text-lg">{label}</div>
						</a>
					))}
				</div>
			</section>

			<Container theme="dark" id="lesson" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="First lesson"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<div className="grid md:grid-cols-3 gap-4 md:gap-8">
									<div>
										<Image
											src="/images/handbook/first-lesson.jpg"
											className="w-full object-cover"
											height={240}
											removeWrapper={true}
										/>
									</div>
									<div className="md:col-span-2">
										<p>
											For the first session of each term, please wait near the
											main entrance to the building your class is in, and your
											tutor will come to find you.
										</p>
										<p>
											Please be aware that the first class may run over slightly
											due to introductions, so if you need to leave at exactly
											21:30, please let the tutor know when you arrive.
										</p>
										<p>
											You do not need to prepare anything for the first lesson.
										</p>
									</div>
								</div>
								<div className="mt-4">
									<h3>What to bring/wear</h3>
									<ul className="list-inside">
										<li>
											Comfortable clothes and shoes that are suitable for moving
											around and stretching in (no heels please).
										</li>
										<li>Notebook, pen and folder.</li>
									</ul>
									<p>
										Your tutor will bring scripts on A4 paper. If you need
										scripts with a specific font, size or paper colour, please
										let your tutor know or you can email{' '}
										<a href="mailto:support@theactorslounge.co.uk">
											support@theactorslounge.co.uk
										</a>{' '}
										to request this.
									</p>
									<p>
										We’ll let you know in advance if you need to prepare
										anything for any of the sessions. If you are not told
										anything, just come along and enjoy the session
									</p>
								</div>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="tutor" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Your tutor"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div className="grid md:grid-cols-2 items-center gap-4 md:gap-8">
								<div>
									<Image
										src="/images/handbook/tutor.jpg"
										className="w-full object-cover"
										removeWrapper={true}
									/>
								</div>
								<div>
									<p>
										You will have one core tutor for the term and they will
										deliver the majority of your sessions.
									</p>
									<p>
										For some sessions you may be taught by guest practitioners
										in standalone workshops and masterclasses on specific
										techniques.
									</p>
									<p>
										All of our tutors are experienced industry professionals, so
										you’re in safe hands.
									</p>
								</div>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light-alt" id="contact" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Keeping in touch"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									After the first session, we will create a Signal group for
									your specific class. Signal is an encrypted messaging app. If
									you’d prefer not to be a part of the group, please email{' '}
									<a href="mailto:act@theactorslounge.co.uk">
										act@theactorslounge.co.uk
									</a>
									.
								</p>
								<p>
									Please take note of our group guidelines which will be posted
									in the chat and copied into the group description. We will
									monitor all groups and they will be closed at the end of term.
									You can download the Signal messaging app and find out more
									about it here:{' '}
									<a href="https://signal.org/#signal" target="_blank">
										https://signal.org/#signal
									</a>
								</p>
								<p>
									If you’d like to call us, our contact number is{' '}
									<a href="tel:+447861699389">07861 699 389</a>. This is also a
									centralised phone number and will be used to invite you to the
									Signal group, so please save this number on your phone now.
								</p>
								<p>
									Please note this number is not to be used if you are running
									late or unable to attend a session, in that case please
									contact your tutor directly.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="attendance" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Running late? Unable to attend?"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									We really hope that you’ll be able to attend all of your
									sessions so that you can get the most out of your time with us
									and also to help your fellow students in group work and team
									dynamics.
								</p>
								<p>
									However, we understand that there may be times that you’re not
									able to attend or are running late. Please let your tutor know
									at your earliest convenience so that they can plan the session
									around your availability so that you and your classmates don’t
									miss out.
								</p>
								<p>
									Full commitment to all sessions is highly encouraged not only
									for your own learning but also because acting requires
									commitment to the group and trust in the ensemble is really
									important. Much of the work is done in pairs and absences
									impact your scene partner too.
								</p>
								<p>
									If you are running late or unable to attend, make sure that
									you contact your tutor directly rather than using the Signal
									group chat. We’d be grateful if you can also let your scene
									partner know if you’re not able to join the session. If you
									are hoping for Spotlight accreditation, then you will need to
									attend a minimum of 80% of sessions each term.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="structure" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Session structure"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									We start with warm-ups to help ground you in the space and
									group. Then you will learn a technique in the first part of
									the session, before applying that technique to your own work.
									You will share your work with the group and receive
									constructive direction as well as observing other students’
									work – which is also an important part of your learning.
								</p>
								<p>
									You will perform to the group in most sessions and there will
									always be a short break during the evening
								</p>
								<p>
									Many classes have a focus on scene work and you will be
									provided with scripts. You may also be guided in finding or
									developing scripts for yourself.
								</p>
								<p>
									In addition to working with your core tutor, there will also
									be opportunities to work with different tutors and scene
									partners. In some classes you may work with a visiting tutor
									on a specific technique. This is an important aspect of the
									training so that you learn to adapt to different direction,
									teaching and acting styles.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="outside" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Outside of classes"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<h3>Homework</h3>
								<p>
									There will be homework, usually learning lines or developing
									character work or scenes. But we understand that you all have
									busy lives, so no homework is compulsory.
								</p>
								<h3>One-to-one feedback</h3>
								<p>
									Towards the end of term your tutor will arrange an individual
									10 minute feedback session to reflect on the term and agree
									targets for the term ahead, should you wish to continue. This
									may take place online or in person and your tutor will contact
									you to arrange.
								</p>
								<h3>Additional Rehearsals</h3>
								<p>
									We don’t run rehearsals outside of your scheduled sessions,
									but students often enjoy meeting up to work on their scenes in
									their own time. This is not compulsory, please refer to the
									Student Code of Conduct for guidance to ensure that you are
									comfortable with any independent arrangements outside of class
									time.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="showcase" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Showcase weekend"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div className="grid md:grid-cols-2 items-center gap-4 md:gap-8">
								<div>
									<Image
										src="/images/handbook/showcase.jpg"
										className="w-full object-cover"
										removeWrapper={true}
									/>
								</div>
								<div>
									<p>
										Every term we finish with a showcase that will take place on
										the weekend of your final session. You will be contacted
										about arrangements for this, but you can expect to share the
										scenes that you’ve been working on in front of an audience
										of TAL students in your local area, friends and family as
										well as TAL staff. This may be at a different location than
										your weekly session.
									</p>
									<p>
										Our focus is on process rather than outcome, so the showcase
										itself is a key part of the learning process. You can learn
										about managing nerves and get experience of performing to an
										audience.
									</p>
								</div>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="opportunities" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Additional opportunities & Facebook community"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div className="grid md:grid-cols-2 items-center gap-8">
								<div>
									<p>
										We welcome you to join our Facebook community where we will
										share information about auditions, opportunities and
										invitations to join theatre trips.
									</p>
									<p>
										We are building a nationwide community of actors and people
										interested in the craft, so we encourage you to follow us on
										social media:
									</p>
									<ul className="list-none space-y-3">
										<li>
											<a
												className="flex cursor-pointer items-center gap-2"
												href="https://www.instagram.com/theactorsloungeuk"
												target="_blank"
											>
												<Image
													src="/images/socials/insta.png"
													alt="Instagram"
													width={24}
													height={24}
													radius="none"
													removeWrapper={true}
												/>
												<span className="font-medium">theactorsloungeuk</span>
											</a>
										</li>
										<li>
											<a
												className="flex cursor-pointer items-center gap-2"
												href="https://www.tiktok.com/@theactorslounge"
												target="_blank"
											>
												<Image
													src="/images/socials/tiktok.png"
													alt="TikTok"
													width={24}
													height={24}
													radius="none"
													removeWrapper={true}
												/>
												<span className="font-medium">theactorslounge</span>
											</a>
										</li>
										<li>
											<a
												className="flex cursor-pointer items-center gap-2"
												href="https://www.facebook.com/theactorslounge.co.uk"
												target="_blank"
											>
												<Image
													src="/images/socials/fb.png"
													alt="Facebook"
													width={24}
													height={24}
													radius="none"
													removeWrapper={true}
												/>
												<span className="font-medium">theactorsloungeuk</span>
											</a>
										</li>
									</ul>
								</div>
								<div>
									<Image
										src="/images/handbook/community.jpg"
										className="w-full object-cover"
										removeWrapper={true}
									/>
								</div>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="emotional" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Emotional wellbeing"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									Due to the nature of acting, you will explore human and
									psychological themes and feelings. You may study and observe
									others working on themes that you may be familiar with from
									contemporary film and television.
								</p>
								<p>
									Please be reassured that you will never be required to go
									anywhere emotionally that you do not wish to go to. You are
									empowered to set your own boundaries. Anyone can take time out
									from an exercise or piece of work at any time, for any reason.
									Just let your tutor know or move to the side of the room. It
									can be helpful to chat through scenes with your partner in
									advance so that you can be sensitive to each other and
									understand each other’s boundaries.
								</p>
								<p>
									If you need some time because you have found the work intense,
									that is absolutely fine. Speak to your tutor if that helps and
									they can work this through with you.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="support" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Support & Safeguarding"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									Please speak to your tutor if there is anything you feel that
									they should be aware of or that it would be helpful for them
									to be sensitive to. This might include themes in your own or
									others’ work. We support you in being mindful of your own
									emotional wellbeing and encourage you to communicate your
									needs.
								</p>
								<p>
									If you have any questions or require additional support,
									please contact{' '}
									<a href="mailto:support@theactorslounge.co.uk">
										support@theactorslounge.co.uk
									</a>
									.
								</p>
								<p>
									Please see our safeguarding policy (
									<a href="https://www.theactorslounge.co.uk/safeguarding-policy">
										https://www.theactorslounge.co.uk/safeguarding-policy
									</a>
									) for further information and support.
								</p>
								<p>
									If you have any safeguarding concerns or would like to raise
									anything with us, please contact Jacqueline Silver on{' '}
									<a href="mailto:support@theactorslounge.co.uk">
										support@theactorslounge.co.uk
									</a>{' '}
									who will always be happy to help.
								</p>
								<p>
									Jacqueline is our designated safeguarding lead. You can also
									call us on <a href="tel:+447861699389">07861 699 389</a> and
									ask Jacqueline to call you back.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="physical" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Physical wellbeing"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									All our courses are practical; there are warmups and movement
									involved. We are here to support you, if there is any work
									where you need adjustments, please let your tutor know and
									don’t push yourself or take risks with your health.
								</p>
								<p>
									Some of our classes contain more physical movement, if you
									speak to your tutor, we can find ways to make them accessible
									and comfortable for you.
								</p>
								<p>
									If you believe it will be helpful, please discuss any health
									issues or disabilities with your tutor or contact
									<a href="mailto:support@theactorslounge.co.uk">
										support@theactorslounge.co.uk
									</a>
									.
								</p>
								<p>
									There is further guidance in the Student Code of Conduct. We
									ask that everyone works on the basis of consent and
									communication, especially when it concerns emotional work and
									physical contact. We ask you to talk to each other, respect
									boundaries and never concern.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="conduct" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Code of Conduct & Individual Needs"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<h3>Code of Conduct</h3>
								<p>
									Our Code of Conduct is attached separately for your reference,
									in line with our terms and conditions which can be found on
									our website{' '}
									<a href="https://www.theactorslounge.co.uk/terms">
										https://www.theactorslounge.co.uk/terms
									</a>
									.
								</p>
								<p>Please read carefully before the start of term.</p>
								<h3>Educational needs and disabilities</h3>
								<p>
									If you have any specific requirements or need accommodations,
									please let us know as soon as possible. We aim to create an
									inclusive environment where every student can thrive.
								</p>
								<p>
									If you have any concerns or require support, don’t hesitate to
									reach out to your tutor or contact us directly at{' '}
									<a href="mailto:support@theactorslounge.co.uk">
										support@theactorslounge.co.uk
									</a>{' '}
									so that we can plan together with you and make adjustments as
									needed.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="progression" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Student Progression"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									The Actor’s Lounge is a Spotlight accredited training
									programme and our courses are in three main levels, Level 1,
									Level 2 and Level 3. Each of these levels lasts for two terms
									and on completion we now offer Level 4 in some locations. Just
									like an athlete or musician, an actor’s training and practice
									is never finished and it is always important to continue
									training and we offer that at TAL.
								</p>
								<p>
									The Actor’s Lounge is a Spotlight accredited training
									programme and our courses are in three main levels, Level 1,
									Level 2 and Level 3. Each of these levels lasts for two terms
									and on completion we now offer Level 4 in some locations. Just
									like an athlete or musician, an actor’s training and practice
									is never finished and it is always important to continue
									training and we offer that at TAL.
								</p>
								<p>
									Not all our students follow our courses in order of level, we
									will always place you in the group where you are best placed
									to progress.
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="dark" id="spotlight" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="What is Spotlight Accreditation?"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									Spotlight has been at the forefront of connecting performers
									with the world’s most successful casting professionals across
									film, television and theatre since 1927. It empowers
									performers to showcase their talents by creating dynamic actor
									profiles and making them accessible to a vast network of
									casting directors and independent project creators. Spotlight
									is firmly placed as a cornerstone of the casting industry and
									the ultimate resource for both performers and casting
									professionals.
								</p>
								<p>
									Find out more about Spotlight on their website:{' '}
									<a href="https://www.spotlight.com" target="_blank">
										https://www.spotlight.com
									</a>
								</p>
								<p>
									As a Spotlight accredited training school, if you spend six
									terms with The Actor’s Lounge over the course of two years,
									you will be eligible to become a Spotlight member. A privilege
									usually reserved for actors with professional credits or
									full-time drama school training.
								</p>
								<p>
									Please let us know if you would like to follow this path by
									emailing{' '}
									<a href="mailto:act@theactorslounge.co.uk">
										act@theactorslounge.co.uk
									</a>
									. In your final term of Level 3, your record of completion can
									then be requested for you to send on to Spotlight. For
									Spotlight accreditation, we expect no more than two absences
									per term and no more than one showcase absence per year.
								</p>
								<p>
									We also love welcoming students who are with us for other
									reasons. Whether you’re here to enjoy the craft, learn new
									skills, build confidence or meet new people – we’re happy to
									have you. Also, you may change your mind on the journey!
								</p>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>

			<Container theme="light" id="more" className="py-8 md:py-16">
				<section className="mx-auto max-w-4xl">
					<Accordion className="p-0" defaultSelectedKeys="all">
						<AccordionItem
							title="Want to know more?"
							className="pb-4"
							classNames={{
								base: '!p-0',
								heading: 'mb-0',
								title: 'border-l-2 border-primary pl-4 text-primary text-4xl',
								indicator: 'text-2xl text-primary',
							}}
							HeadingComponent="h2"
						>
							<div>
								<p>
									Your core tutor is your main point of contact, if you have any
									questions, please get in touch with them first.
								</p>
								<p>
									You can also find further information, including our terms and
									conditions, on our website{' '}
									<a href="https://www.theactorslounge.co.uk">
										https://www.theactorslounge.co.uk
									</a>
									.
								</p>
								<p>
									If you can’t find the answer you’re looking for, please email{' '}
									<a href="mailto:act@theactorslounge.co.uk">
										act@theactorslounge.co.uk
									</a>
									.
								</p>
								<div className="mt-8 flex items-center justify-center">
									<Button
										as={Link}
										target="_blank"
										color="primary"
										href="/handbook.pdf"
										radius="sm"
										variant="solid"
									>
										Download the PDF Handbook
									</Button>
								</div>
							</div>
						</AccordionItem>
					</Accordion>
				</section>
			</Container>
		</div>
	)
}
