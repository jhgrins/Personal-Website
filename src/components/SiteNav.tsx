import { ThemeToggle } from "./ThemeToggle";

const links = [
	{ label: "About", href: "#about" },
	{ label: "Work", href: "#work" },
	{ label: "Say hi", href: "#say-hi" }
];

export const SiteNav = () => (
	<header className="flex justify-center pt-4 md:justify-end">
		<div className="flex items-center gap-1 rounded-full border-2 border-ink bg-card p-1">
			<nav aria-label="Page sections">
				<ul className="flex">
					{links.map(({ label, href }) => (
						<li key={href}>
							<a
								href={href}
								className="block rounded-full px-4 py-2 font-semibold whitespace-nowrap transition-colors hover:bg-mint hover:text-on-bright"
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</nav>
			<div aria-hidden="true" className="h-6 w-0.5 bg-ink/20" />
			<ThemeToggle />
		</div>
	</header>
);
