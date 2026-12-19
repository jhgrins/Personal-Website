import { MotionConfig } from "motion/react";
import { useRef } from "react";

import { Hero } from "./components/Hero";
import { MyCats } from "./components/MyCats";
import { SiteNav } from "./components/SiteNav";
import { YarnThread } from "./components/YarnThread";
import { contactLinks, projects, type Project } from "./content";

// Empty space the yarn crosses between sections.
const YarnGap = () => <div data-yarn-gap aria-hidden="true" className="h-32 sm:h-40" />;

const SectionHeading = ({ children }: { children: string }) => (
	<h2 className="mb-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{children}</h2>
);

const ProjectCard = ({ project, featured }: { project: Project; featured: boolean }) => (
	<article
		className={`rounded-2xl border-2 border-ink bg-card p-6 sm:p-8 ${featured ? "md:col-span-2" : ""}`}
	>
		<h3 className="font-display text-2xl font-bold text-balance">{project.title}</h3>
		<p className="mt-1 text-sm text-muted">{project.meta}</p>
		<p className="mt-4 leading-relaxed">{project.body}</p>
		{project.link && (
			<a
				href={project.link.href}
				className="mt-5 inline-block rounded-full border-2 border-on-bright bg-yarn px-5 py-2.5 font-bold text-on-bright transition-transform hover:-translate-y-0.5"
			>
				{project.link.label} <span aria-hidden="true">→</span>
			</a>
		)}
	</article>
);

const App = () => {
	const pageRef = useRef<HTMLDivElement>(null);

	return (
		<MotionConfig reducedMotion="user">
			<div aria-hidden="true" className="scallops" />
			<div ref={pageRef} className="relative isolate mx-auto max-w-5xl overflow-x-clip px-8 sm:px-16">
				<YarnThread containerRef={pageRef} />
				<SiteNav />

				<main>
					<Hero />

					<YarnGap />

					<section id="about" className="mx-auto max-w-2xl scroll-mt-10">
						<SectionHeading>About</SectionHeading>
						<div className="space-y-4 text-lg leading-relaxed">
							<p>
								I'm a backend-focused full stack engineer in San Francisco who likes building things
								for humans. I work at Epic Games, where I've helped keep logins running during
								Fortnite events with 10M+ concurrent players. Before that, I worked on payments at
								Twitch.
							</p>
							<p>
								I'm also a serial hobbyist. On any given weekend I might be knitting, sewing, throwing
								clay, tinkering, or falling down an obscure history rabbit hole. Occasionally, I even
								touch grass (see photo above) and go see the world.
							</p>
						</div>
					</section>

					<YarnGap />

					<section id="work" className="scroll-mt-10">
						<SectionHeading>Latest Work</SectionHeading>
						<div className="grid gap-5 md:grid-cols-2">
							{projects.map((project, i) => (
								<ProjectCard key={project.title} project={project} featured={i === 0} />
							))}
						</div>
					</section>

					<YarnGap />

					<section id="say-hi" className="scroll-mt-10 text-center">
						<SectionHeading>Say hi</SectionHeading>
						<ul className="flex flex-wrap justify-center gap-3">
							{contactLinks.map(({ label, href, Icon }) => (
								<li key={label}>
									<a
										href={href}
										className="flex items-center gap-2 rounded-full border-2 border-ink bg-card px-5 py-3 font-semibold transition-colors hover:bg-mint hover:text-on-bright"
									>
										<Icon aria-hidden="true" className="size-5" />
										{label}
									</a>
								</li>
							))}
						</ul>
					</section>

					<MyCats />
				</main>
			</div>
		</MotionConfig>
	);
};

export default App;
