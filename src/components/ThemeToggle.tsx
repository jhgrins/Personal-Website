import { Toggle, Tooltip } from "radix-ui";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

// Storage can be blocked; the theme still works, it just isn't remembered.
const readChoice = () => {
	try {
		return localStorage.getItem("theme");
	} catch {
		return null;
	}
};

const saveChoice = (theme: string | null) => {
	try {
		if (theme) localStorage.setItem("theme", theme);
		else localStorage.removeItem("theme");
	} catch {
		// See above.
	}
};

const systemTheme = () => (systemDark.matches ? "dark" : "light");

export const ThemeToggle = () => {
	// index.html sets the initial theme before React loads.
	const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? systemTheme());
	const dark = theme === "dark";

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	// Follow the system, unless the visitor picked the opposite theme.
	useEffect(() => {
		const followSystem = () => {
			if (readChoice() === systemTheme()) saveChoice(null);
			if (!readChoice()) setTheme(systemTheme());
		};
		followSystem();
		systemDark.addEventListener("change", followSystem);
		return () => systemDark.removeEventListener("change", followSystem);
	}, []);

	const changeTheme = (nextDark: boolean) => {
		const next = nextDark ? "dark" : "light";
		saveChoice(next === systemTheme() ? null : next);
		setTheme(next);
	};

	const Icon = dark ? FaSun : FaMoon;

	return (
		<Tooltip.Provider delayDuration={300}>
			<Tooltip.Root>
				<Tooltip.Trigger asChild>
					<Toggle.Root
						pressed={dark}
						onPressedChange={changeTheme}
						aria-label="Dark mode"
						className="rounded-full p-2.5 transition-colors hover:bg-mint hover:text-on-bright"
					>
						<Icon aria-hidden="true" className="size-5" />
					</Toggle.Root>
				</Tooltip.Trigger>
				<Tooltip.Portal>
					<Tooltip.Content
						sideOffset={6}
						className="rounded-md bg-ink px-3 py-1.5 text-sm text-page"
					>
						{dark ? "Lights on" : "Lights off"}
					</Tooltip.Content>
				</Tooltip.Portal>
			</Tooltip.Root>
		</Tooltip.Provider>
	);
};
