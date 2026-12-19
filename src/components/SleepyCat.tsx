import { motion } from "motion/react";
import { useEffect, useState } from "react";

const AWAKE_MS = 2600;

const CatFace = ({ awake }: { awake: boolean }) => (
	<g>
		{awake ? (
			<g fill="var(--ink)" stroke="none">
				<ellipse cx="153" cy="99" rx="3.5" ry="5" />
				<ellipse cx="177" cy="99" rx="3.5" ry="5" />
			</g>
		) : (
			<path d="M147 99 q6 5 12 0 M171 99 q6 5 12 0" />
		)}
		<path d="M162 107 h6 l-3 3.5 z" fill="var(--yarn)" />
		<path d="M165 111 q-4 5 -8 1 M165 111 q4 5 8 1" />
		<path d="M140 105 l-14 -3 M140 110 l-14 2 M190 105 l14 -3 M190 110 l14 2" strokeWidth="1.5" />
	</g>
);

export const SleepyCat = () => {
	const [awake, setAwake] = useState(false);

	useEffect(() => {
		if (!awake) return;
		const timer = setTimeout(() => setAwake(false), AWAKE_MS);
		return () => clearTimeout(timer);
	}, [awake]);

	return (
		<div className="flex justify-center">
			<button
				id="cat"
				type="button"
				aria-label="Wake the cat"
				onClick={() => setAwake(true)}
				className="w-72 cursor-pointer rounded-2xl sm:w-80"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 320 150"
					className="block w-full overflow-visible"
					fill="none"
					stroke="var(--ink)"
					strokeWidth="2.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					{/* Tail */}
					<motion.path
						d="M284 130 C314 128 318 96 298 88"
						strokeWidth="9"
						style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
						animate={{ rotate: awake ? [0, 14, -8, 14, 0] : 0 }}
						transition={{ duration: 1.8 }}
					/>
					{/* Body */}
					<path
						d="M186 82 C232 62 292 80 294 122 C295 135 287 140 274 140 H152 C138 140 138 126 146 118"
						fill="var(--card)"
					/>
					{/* Head, with one dark ear like the original site's cat */}
					<motion.g
						animate={{ y: awake ? -6 : 0 }}
						transition={{ type: "spring", stiffness: 200, damping: 14 }}
					>
						<path d="M141 84 L140 54 L162 70" fill="var(--card)" />
						<path d="M170 70 L191 54 L190 84" fill="var(--ink)" />
						<ellipse cx="165" cy="98" rx="32" ry="29" fill="var(--card)" />
						<CatFace awake={awake} />
					</motion.g>
					{/* Yarn ball: rolls back along its own strand when batted */}
					<motion.g
						animate={{ x: awake ? [0, 0, -46, 0] : 0 }}
						transition={{ duration: 2.2, times: [0, 0.2, 0.5, 1], ease: "easeInOut" }}
					>
						<motion.g
							data-yarn-end
							style={{ transformBox: "fill-box", transformOrigin: "center" }}
							animate={{ rotate: awake ? [0, 0, -110, 0] : 0 }}
							transition={{ duration: 2.2, times: [0, 0.2, 0.5, 1], ease: "easeInOut" }}
							stroke="var(--on-bright)"
							strokeWidth="2"
						>
							<circle cx="78" cy="115" r="25" fill="var(--yarn)" />
							<path d="M56 104 Q80 96 100 108 M54 114 Q80 106 102 119 M58 128 Q78 116 98 130 M70 92 Q60 114 72 139 M84 91 Q76 114 88 138" />
						</motion.g>
					</motion.g>
					{/* Front paw */}
					<motion.ellipse
						cx="142"
						cy="133"
						rx="14"
						ry="7.5"
						fill="var(--card)"
						animate={{ x: awake ? [0, 6, -34, 0] : 0, y: awake ? [0, -10, -16, 0] : 0 }}
						transition={{ duration: 0.9, times: [0, 0.3, 0.55, 1] }}
					/>
					{!awake && (
						<path
							d="M201 48 h8 l-8 10 h8 M215 29 h10 l-10 13 h10 M232 6 h12 l-12 16 h12"
							stroke="var(--muted)"
							strokeWidth="3.5"
						/>
					)}
				</svg>
			</button>
			<p role="status" className="sr-only">
				{awake ? "The cat wakes up and bats the yarn ball." : ""}
			</p>
		</div>
	);
};
