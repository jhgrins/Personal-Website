import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";

import { buildYarnPath, type Point } from "../yarnPath";

const STROKE = 3;
const SAMPLE_STEP = 8;
// How far down the viewport the loose end of the yarn sits while scrolling.
const REVEAL_AT = 0.75;

type Layout = { d: string; width: number; height: number };

const measure = (container: HTMLElement): Layout | null => {
	const start = container.querySelector("[data-yarn-start]");
	const around = container.querySelector("[data-yarn-around]");
	const end = container.querySelector("[data-yarn-end]");
	if (!start || !around || !end) return null;

	const box = container.getBoundingClientRect();
	const startBox = start.getBoundingClientRect();
	// A range hugs the text itself; the element's own box can be wider.
	const text = document.createRange();
	text.selectNodeContents(around);
	const textBox = text.getBoundingClientRect();
	const endBox = end.getBoundingClientRect();
	const gaps = [...container.querySelectorAll("[data-yarn-gap]")].map((gap) => {
		const gapBox = gap.getBoundingClientRect();
		return gapBox.top + gapBox.height / 2 - box.top;
	});
	const from: Point = {
		x: startBox.right - box.left,
		y: startBox.bottom - box.top + STROKE / 2
	};
	const to: Point = {
		x: endBox.left + endBox.width / 2 - box.left,
		y: endBox.bottom - box.top - 2
	};

	return { d: buildYarnPath(
			startBox.left - box.left,
			from,
			textBox.right - box.left,
			gaps,
			to,
			box.width
		), width: box.width, height: box.height };
};

export const YarnThread = ({ containerRef }: { containerRef: RefObject<HTMLElement | null> }) => {
	const furthest = useRef(0);
	const pathRef = useRef<SVGPathElement>(null);
	const [layout, setLayout] = useState<Layout | null>(null);
	const [total, setTotal] = useState(0);
	const reducedMotion = useReducedMotion();
	const drawn = useSpring(0, { stiffness: 60, damping: 20 });
	const dashOffset = useTransform(drawn, (length) => Math.max(total - length, 0));

	// Not a layout effect: the parent's ref isn't attached yet when those run.
	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;
		const remeasure = () => setLayout(measure(container));
		const observer = new ResizeObserver(remeasure);
		observer.observe(container);
		// Swapping in the web fonts moves words without always resizing the page.
		document.fonts.addEventListener("loadingdone", remeasure);
		document.fonts.ready.then(remeasure);
		return () => {
			observer.disconnect();
			document.fonts.removeEventListener("loadingdone", remeasure);
		};
	}, [containerRef]);

	useEffect(() => {
		const path = pathRef.current;
		const container = containerRef.current;
		if (!path || !container) return;

		const length = path.getTotalLength();
		setTotal(length);

		const heights: number[] = [];
		for (let l = 0; l <= length; l += SAMPLE_STEP) heights.push(path.getPointAtLength(l).y);

		const update = () => {
			const atBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
			const revealY = atBottom
				? Infinity
				: window.innerHeight * REVEAL_AT - container.getBoundingClientRect().top;
			// Once unwound, the yarn stays put when scrolling back up.
			furthest.current = Math.max(furthest.current, revealY);
			const lastVisible = heights.findLastIndex((y) => y <= furthest.current);
			drawn.set(lastVisible === heights.length - 1 ? length : Math.max(lastVisible, 0) * SAMPLE_STEP);
		};

		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, [layout, containerRef, drawn]);

	if (!layout) return null;

	return (
		<svg
			aria-hidden="true"
			width={layout.width}
			height={layout.height}
			className="pointer-events-none absolute inset-0 -z-10"
		>
			<motion.path
				ref={pathRef}
				d={layout.d}
				fill="none"
				stroke="var(--yarn)"
				strokeWidth={STROKE}
				strokeLinecap="round"
				strokeDasharray={reducedMotion ? undefined : total || 1}
				style={reducedMotion ? undefined : { strokeDashoffset: dashOffset }}
				visibility={total ? "visible" : "hidden"}
			/>
		</svg>
	);
};
