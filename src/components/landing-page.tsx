'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
	ClipboardListIcon,
	DatabaseIcon,
	FileSpreadsheetIcon,
	KeyRoundIcon,
	ShieldCheckIcon,
	UsersIcon,
	type LucideIcon,
} from 'lucide-react';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';

import { Button } from '@/components/ui/button';

/* -------------------------------------------------------------------------- */
/*  Design tokens                                                             */
/*  Night  #0E1B3D  deep navy, the "evening before a new school day"          */
/*  Sun    #FFC233  the one warm accent, used for action and hope             */
/*  Leaf   #1E8F6E  growth                                                    */
/*  Royal  #2447B8  trust, used on light surfaces                             */
/*  Mist   #F6F9FC  page background on light sections                         */
/* -------------------------------------------------------------------------- */

const display = Bricolage_Grotesque({
	subsets: ['latin'],
	variable: '--font-display',
	display: 'swap',
});
const body = Figtree({
	subsets: ['latin'],
	variable: '--font-body',
	display: 'swap',
});

const headingFont = 'font-[family-name:var(--font-display)]';

/**
 * Optional: drop a real photo of the children you serve into /public and set it
 * here (for example '/hero-scholars.jpg'). It replaces the illustrated sunrise
 * inside the arch. Only use photos you have permission to publish.
 */
const HERO_PHOTO: string | null = null;

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const beliefs = [
	{
		title: 'No child gets lost between school years.',
		description:
			'Every school, course, and enrollment status stays attached to the child, so support carries on from one year to the next.',
		bar: 'border-[#FFC233]',
	},
	{
		title: 'Family information stays private.',
		description:
			'Sensitive details are visible only to the people who need them to help.',
		bar: 'border-[#1E8F6E]',
	},
	{
		title: 'Staff time goes to children, not spreadsheets.',
		description:
			'Less searching and retyping means more time for the families and scholars we serve.',
		bar: 'border-[#2447B8]',
	},
];

type Tone = 'navy' | 'sun' | 'white' | 'leaf' | 'sky';

const tones: Record<
	Tone,
	{ card: string; icon: string; text: string; chip: string }
> = {
	navy: {
		card: 'bg-[#0E1B3D] text-white',
		icon: 'bg-[#FFC233] text-[#0E1B3D]',
		text: 'text-white/75',
		chip: 'bg-white/10 text-white',
	},
	sun: {
		card: 'bg-[#FFC233] text-[#0E1B3D]',
		icon: 'bg-[#0E1B3D] text-[#FFC233]',
		text: 'text-[#0E1B3D]/75',
		chip: 'bg-[#0E1B3D]/10 text-[#0E1B3D]',
	},
	white: {
		card: 'bg-white text-[#0E1B3D] border border-[#0E1B3D]/10',
		icon: 'bg-[#EAF1FF] text-[#2447B8]',
		text: 'text-[#0E1B3D]/70',
		chip: 'bg-[#EAF1FF] text-[#2447B8]',
	},
	leaf: {
		card: 'bg-[#DDF5EC] text-[#0E1B3D]',
		icon: 'bg-[#1E8F6E] text-white',
		text: 'text-[#0E1B3D]/75',
		chip: 'bg-white/70 text-[#0E1B3D]',
	},
	sky: {
		card: 'bg-[#E3EEFF] text-[#0E1B3D]',
		icon: 'bg-[#2447B8] text-white',
		text: 'text-[#0E1B3D]/75',
		chip: 'bg-white/70 text-[#0E1B3D]',
	},
};

type Feature = {
	icon: LucideIcon;
	title: string;
	description: string;
	tone: Tone;
	className: string;
	chips?: string[];
};

const features: Feature[] = [
	{
		icon: UsersIcon,
		title: 'One record that follows every child',
		description:
			'Identity, address, and household details live in a single clean record, so families are never asked the same questions twice.',
		tone: 'navy',
		className: 'lg:col-span-4',
		chips: ['Identity', 'Address', 'Household'],
	},
	{
		icon: ClipboardListIcon,
		title: 'Every school year, accounted for',
		description:
			'Track the school, course, and education status for each year alongside the permanent record.',
		tone: 'sun',
		className: 'lg:col-span-2',
		chips: ['School', 'Course', 'Status'],
	},
	{
		icon: ShieldCheckIcon,
		title: 'The right access for each person',
		description:
			'Staff handle daily work. Admins and super admins manage records and accounts. Everyone sees only what they should.',
		tone: 'white',
		className: 'lg:col-span-2',
	},
	{
		icon: KeyRoundIcon,
		title: 'Accounts you can trust',
		description:
			'Verified email, self-service password recovery, and admin-managed credentials keep every sign-in accountable.',
		tone: 'leaf',
		className: 'lg:col-span-2',
	},
	{
		icon: FileSpreadsheetIcon,
		title: 'Reports in one click',
		description:
			'Send any registry view to Excel for reports, compliance paperwork, and offline review.',
		tone: 'sky',
		className: 'lg:col-span-2',
	},
	{
		icon: DatabaseIcon,
		title: 'One source of truth for the whole team',
		description:
			'Supabase-backed storage with pooled connections keeps every record current, whoever is looking at it and wherever they are.',
		tone: 'white',
		className: 'lg:col-span-6',
	},
];

const roles = [
	{
		name: 'Super Admin',
		dot: 'bg-[#FFC233]',
		description:
			'Sets the rules. Controls institutional access, policy changes, and high-trust operations from one console.',
	},
	{
		name: 'Admin',
		dot: 'bg-[#1E8F6E]',
		description:
			'Keeps things moving. Approves workflows, manages records, and monitors daily work across teams.',
	},
	{
		name: 'Staff',
		dot: 'bg-[#2447B8]',
		description:
			'Does the everyday work. A focused workspace for the routine tasks that keep scholars supported.',
	},
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export function LandingPage() {
	return (
		<div
			className={`${display.variable} ${body.variable} min-h-screen bg-white font-[family-name:var(--font-body)] text-[#0E1B3D] antialiased`}
		>
			<LandingNav />
			<LandingHero />
			<LandingMission />
			<LandingFeatures />
			<LandingRoles />
			<LandingCta />
			<LandingFooter />
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/*  Nav                                                                       */
/* -------------------------------------------------------------------------- */

function BrandMark() {
	return (
		<span
			className={`${headingFont} flex size-9 items-center justify-center rounded-xl bg-[#FFC233] text-sm font-bold text-[#0E1B3D]`}
		>
			ES
		</span>
	);
}

function LandingNav() {
	const link =
		'hidden rounded-md px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC233] md:block';

	return (
		<header className="sticky top-0 z-30 border-b border-white/10 bg-[#0E1B3D]/85 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
				<a
					href="#top"
					className="flex items-center gap-2.5 rounded-md text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC233]"
				>
					<BrandMark />
					<span className={`${headingFont} text-base font-semibold`}>
						ERDA Scholar
					</span>
				</a>
				<nav className="flex items-center gap-1" aria-label="Main">
					<a href="#mission" className={link}>
						Our mission
					</a>
					<a href="#features" className={link}>
						Features
					</a>
					<a href="#roles" className={link}>
						Roles
					</a>
					<Button
						asChild
						size="sm"
						className="ml-2 bg-[#FFC233] font-semibold text-[#0E1B3D] hover:bg-[#FFD15E]"
					>
						<a href="/login">Sign in</a>
					</Button>
				</nav>
			</div>
		</header>
	);
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function LandingHero() {
	const reduce = useReducedMotion();

	// One orchestrated entrance for the hero copy, then everything stays still.
	const enter = (i: number) =>
		reduce
			? {}
			: {
					initial: { opacity: 0, y: 20 },
					animate: { opacity: 1, y: 0 },
					transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: 'easeOut' as const },
				};

	return (
		<section
			id="top"
			className="relative overflow-hidden bg-[#0E1B3D] text-white"
		>
			<div
				aria-hidden
				className="pointer-events-none absolute -top-40 -left-32 size-[28rem] rounded-full bg-[#2447B8]/25 blur-3xl"
			/>
			<div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
				<div>
					<motion.h1
						{...enter(0)}
						className={`${headingFont} text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl`}
					>
						Every child deserves the chance to keep learning.
					</motion.h1>
					<motion.p
						{...enter(1)}
						className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8"
					>
						ERDA Scholar helps our team look after every scholar: their
						records, their school years, and the support they need. That way,
						no child slips through the cracks.
					</motion.p>
					<motion.div
						{...enter(2)}
						className="mt-9 flex flex-wrap items-center gap-3"
					>
						<Button
							asChild
							size="lg"
							className="bg-[#FFC233] font-semibold text-[#0E1B3D] hover:bg-[#FFD15E]"
						>
							<a href="/login">Sign in</a>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
						>
							<a href="#mission">See how it helps</a>
						</Button>
					</motion.div>
					<motion.p {...enter(3)} className="mt-6 text-sm text-white/55">
						For ERDA staff, admins, and super admins.
					</motion.p>
				</div>

				<HeroVisual reduce={!!reduce} />
			</div>
		</section>
	);
}

function HeroVisual({ reduce }: { reduce: boolean }) {
	return (
		<div className="relative mx-auto h-[440px] w-full max-w-sm sm:h-[500px]">
			{/* Arch: a doorway into the school year */}
			<div className="absolute inset-x-4 top-0 bottom-0 overflow-hidden rounded-t-[999px] border border-white/15 bg-[#17306B]">
				{HERO_PHOTO ? (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={HERO_PHOTO}
						alt="Scholars supported by ERDA"
						className="size-full object-cover"
					/>
				) : (
					<svg
						viewBox="0 0 300 500"
						preserveAspectRatio="xMidYMax slice"
						className="size-full"
						role="img"
						aria-label="A sun rising over green hills"
					>
						<rect width="300" height="500" fill="#17306B" />
						<g fill="#ffffff" opacity="0.55">
							<circle cx="60" cy="90" r="1.6" />
							<circle cx="235" cy="70" r="1.6" />
							<circle cx="200" cy="140" r="1.2" />
							<circle cx="95" cy="170" r="1.2" />
							<circle cx="255" cy="200" r="1.4" />
						</g>
						<motion.circle
							cx="150"
							r="78"
							fill="#FFC233"
							initial={reduce ? false : { cy: 420 }}
							animate={{ cy: 300 }}
							transition={{ duration: 1.8, delay: 0.3, ease: 'easeOut' }}
						/>
						<path
							d="M0 360 Q90 300 190 350 T300 330 V500 H0 Z"
							fill="#2BB58C"
						/>
						<path
							d="M0 415 Q120 360 300 420 V500 H0 Z"
							fill="#1E8F6E"
						/>
					</svg>
				)}
			</div>

			{/* Sample record card */}
			<div className="absolute bottom-10 -left-2 w-60 rounded-2xl bg-white p-4 text-[#0E1B3D] shadow-2xl shadow-black/30 sm:-left-8">
				<div className="flex items-center gap-3">
					<span className="flex size-9 items-center justify-center rounded-full bg-[#EAF1FF] text-[#2447B8]">
						<UsersIcon className="size-4" aria-hidden="true" />
					</span>
					<div>
						<p className={`${headingFont} text-sm font-semibold`}>
							Scholar record
						</p>
						<p className="text-xs text-[#0E1B3D]/60">Sample preview</p>
					</div>
				</div>
				<div className="mt-4 flex items-center justify-between text-xs">
					<span className="text-[#0E1B3D]/60">This school year</span>
					<span className="rounded-full bg-[#DDF5EC] px-2 py-0.5 font-medium text-[#1E8F6E]">
						Enrolled
					</span>
				</div>
				<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#0E1B3D]/10">
					<div className="h-full w-3/4 rounded-full bg-[#1E8F6E]" />
				</div>
			</div>

			{/* Privacy chip */}
			<div className="absolute top-28 -right-1 flex items-center gap-2 rounded-full border border-white/20 bg-[#0E1B3D]/70 px-3.5 py-2 text-xs font-medium text-white backdrop-blur sm:-right-6">
				<ShieldCheckIcon
					className="size-4 text-[#FFC233]"
					aria-hidden="true"
				/>
				Private to authorized staff
			</div>
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/*  Mission                                                                   */
/* -------------------------------------------------------------------------- */

function LandingMission() {
	return (
		<section id="mission" className="scroll-mt-16 bg-[#F6F9FC] py-20 sm:py-28">
			<div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
				<div>
					<h2
						className={`${headingFont} text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl`}
					>
						Behind every record is a child with a future.
					</h2>
					<p className="mt-6 max-w-lg text-base leading-7 text-[#0E1B3D]/70 sm:text-lg sm:leading-8">
						A scholarship only works when the paperwork keeps up. ERDA Scholar
						takes the busywork off our team so their time and energy go to the
						children they serve.
					</p>
				</div>
				<ul className="space-y-8">
					{beliefs.map((belief) => (
						<li key={belief.title} className={`border-l-4 pl-6 ${belief.bar}`}>
							<h3 className={`${headingFont} text-xl font-semibold`}>
								{belief.title}
							</h3>
							<p className="mt-2 max-w-md text-[15px] leading-7 text-[#0E1B3D]/70">
								{belief.description}
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

/* -------------------------------------------------------------------------- */
/*  Features                                                                  */
/* -------------------------------------------------------------------------- */

function FeatureCard({ feature }: { feature: Feature }) {
	const tone = tones[feature.tone];
	const wide = feature.className.includes('col-span-6');

	return (
		<article
			className={`flex flex-col justify-between gap-10 rounded-3xl p-7 sm:p-8 ${tone.card} ${feature.className} ${
				wide ? 'lg:flex-row lg:items-center' : ''
			}`}
		>
			<div className={wide ? 'lg:max-w-xl' : ''}>
				<span
					className={`inline-flex size-11 items-center justify-center rounded-2xl ${tone.icon}`}
				>
					<feature.icon className="size-5" aria-hidden="true" />
				</span>
				<h3
					className={`${headingFont} mt-6 text-xl leading-snug font-semibold sm:text-2xl`}
				>
					{feature.title}
				</h3>
				<p className={`mt-3 max-w-md text-[15px] leading-7 ${tone.text}`}>
					{feature.description}
				</p>
			</div>
			{feature.chips && (
				<ul className="flex flex-wrap gap-2">
					{feature.chips.map((chip) => (
						<li
							key={chip}
							className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${tone.chip}`}
						>
							{chip}
						</li>
					))}
				</ul>
			)}
		</article>
	);
}

function LandingFeatures() {
	return (
		<section id="features" className="scroll-mt-16 bg-white py-20 sm:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
					<h2
						className={`${headingFont} text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl`}
					>
						Everything our team needs to look after every scholar.
					</h2>
					<p className="max-w-lg text-base leading-7 text-[#0E1B3D]/70 sm:text-lg sm:leading-8">
						Built around the way records, enrollments, and accounts actually
						move through a scholarship office, not around generic admin tables.
					</p>
				</div>
				<div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
					{features.map((feature) => (
						<FeatureCard key={feature.title} feature={feature} />
					))}
				</div>
			</div>
		</section>
	);
}

/* -------------------------------------------------------------------------- */
/*  Roles                                                                     */
/* -------------------------------------------------------------------------- */

function LandingRoles() {
	return (
		<section id="roles" className="scroll-mt-16 bg-[#F6F9FC] py-20 sm:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<h2
					className={`${headingFont} max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl`}
				>
					The right view for every person on the team.
				</h2>
				<p className="mt-5 max-w-xl text-base leading-7 text-[#0E1B3D]/70 sm:text-lg sm:leading-8">
					Three access levels keep sensitive work where it belongs while
					everyday tasks stay quick.
				</p>
				<div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[#0E1B3D]/10 bg-[#0E1B3D]/10 md:grid-cols-3">
					{roles.map((role) => (
						<div key={role.name} className="bg-white p-8 sm:p-10">
							<span
								className={`block size-3.5 rounded-full ${role.dot}`}
								aria-hidden="true"
							/>
							<h3 className={`${headingFont} mt-6 text-2xl font-semibold`}>
								{role.name}
							</h3>
							<p className="mt-3 text-[15px] leading-7 text-[#0E1B3D]/70">
								{role.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* -------------------------------------------------------------------------- */
/*  CTA + Footer                                                              */
/* -------------------------------------------------------------------------- */

function LandingCta() {
	return (
		<section className="bg-white py-20 sm:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="relative overflow-hidden rounded-[2rem] bg-[#0E1B3D] px-6 py-14 sm:px-14 sm:py-20">
					<div
						aria-hidden
						className="pointer-events-none absolute -right-20 -bottom-28 size-80 rounded-full bg-[#FFC233] sm:-right-10 sm:size-96"
					/>
					<div
						aria-hidden
						className="pointer-events-none absolute -right-24 -bottom-12 h-40 w-[26rem] rounded-[100%] bg-[#1E8F6E] sm:-right-12"
					/>
					<div className="relative max-w-xl">
						<h2
							className={`${headingFont} text-3xl leading-tight font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl`}
						>
							Help every scholar stay in school.
						</h2>
						<p className="mt-5 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
							Sign in with your ERDA Scholar account. Staff, admins, and super
							admins each land in the workspace built for their role.
						</p>
						<div className="mt-9">
							<Button
								asChild
								size="lg"
								className="bg-[#FFC233] font-semibold text-[#0E1B3D] hover:bg-[#FFD15E]"
							>
								<a href="/login">Sign in</a>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function LandingFooter() {
	return (
		<footer className="border-t border-[#0E1B3D]/10 bg-white py-10">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
				<div className="flex items-center gap-2.5">
					<BrandMark />
					<span className={`${headingFont} text-sm font-semibold`}>
						ERDA Scholar System
					</span>
				</div>
				<p className="text-xs text-[#0E1B3D]/60">
					&copy; {new Date().getFullYear()} ERDA Scholar System. All rights
					reserved.
				</p>
				<a
					href="/login"
					className="rounded-md text-xs font-medium text-[#0E1B3D]/70 transition-colors hover:text-[#0E1B3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2447B8]"
				>
					Sign in
				</a>
			</div>
		</footer>
	);
}