const STAR = "M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10 Z";

// Drawn rather than typed as ✧･ﾟ, which renders differently from font to font.
export const Sparkles = () => (
	<svg
		aria-hidden="true"
		viewBox="0 0 74 32"
		className="ml-2 inline-block h-[1em] w-auto overflow-visible align-[-0.1em]"
		fill="var(--yarn)"
	>
		<g className="twinkle">
			<path d={STAR} transform="translate(12 17)" fill="none" stroke="var(--yarn)" strokeWidth="2" strokeLinejoin="round" />
		</g>
		<circle cx="28" cy="20" r="2" />
		<circle cx="36" cy="10" r="2.5" fill="none" stroke="var(--yarn)" strokeWidth="1.5" />
		<g className="twinkle [animation-delay:-0.8s]">
			<path d={STAR} transform="translate(50 20) scale(0.7)" />
		</g>
		<g className="twinkle [animation-delay:-1.6s]">
			<path d={STAR} transform="translate(66 8) scale(0.5)" />
		</g>
	</svg>
);
