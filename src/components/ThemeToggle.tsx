import { Toggle, Tooltip } from "radix-ui";
import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

export const ThemeToggle = () => {
	// index.html sets the initial theme before React loads.
	const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

	const changeTheme = (nextDark: boolean) => {
		const theme = nextDark ? "dark" : "light";
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem("theme", theme);
		} catch {
			// Storage can be blocked; the theme still applies to this visit.
		}
		setDark(nextDark);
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
