import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";

export type Project = {
	title: string;
	meta: string;
	body: string;
	link?: { label: string; href: string };
};

export const projects: Project[] = [
	{
		title: "Millennium Falcon: Smugglers Run × Fortnite",
		meta: "Lead engineer, account linking · Epic Games · 2026",
		body: "When you fly the Millennium Falcon at a Disney park, you can now earn rewards in Fortnite. I led engineering for the account linking that makes that possible, building the frontend, backend, and two-way data sharing between Disney and Epic. It also means I can officially say I've achieved a childhood dream of working on a Disney ride.",
		link: {
			label: "Read the announcement",
			href: "https://www.epicgames.com/site/news/millennium-falcon-smugglers-run-brings-the-adventure-to-fortnite"
		}
	}
];

export const contactLinks: { label: string; href: string; Icon: IconType }[] = [
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/jhgrins/", Icon: FaLinkedin },
	{ label: "GitHub", href: "https://github.com/jhgrins", Icon: FaGithub },
	{ label: "Instagram", href: "https://www.instagram.com/josette.grinslade/", Icon: FaInstagram },
	{
		label: "YouTube",
		href: "https://www.youtube.com/channel/UCplZPrdYG0-bXWngzPiDwgQ",
		Icon: FaYoutube
	}
];
