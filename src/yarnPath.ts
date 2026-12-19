export type Point = { x: number; y: number };

const EDGE = 12;
const TEXT_CLEARANCE = 24;
const DROP = 56;
const LOOP_WIDTH = 34;
const LOOP_HEIGHT = 40;

/**
 * One continuous strand: it underlines the word from
 * `underlineStart` to `from.x`, rounds the text ending at
 * `textRight`, crosses the page through each gap
 * (with a loop in the middle), runs down the margins between gaps, and ends at `to`.
 */
export const buildYarnPath = (
	underlineStart: number,
	from: Point,
	textRight: number,
	gaps: number[],
	to: Point,
	width: number
): string => {
	const left = EDGE;
	const right = width - EDGE;
	const middle = width / 2;
	const [firstGap = from.y, ...otherGaps] = gaps;

	const turnX = Math.min(Math.max(from.x, textRight) + TEXT_CLEARANCE, right);
	const turnY = from.y + 34;

	// Out past the text, down around it, then over to the left margin.
	const segments = [
		`M ${underlineStart} ${from.y}`,
		`L ${from.x} ${from.y}`,
		`C ${(from.x + turnX) / 2} ${from.y}, ${turnX} ${from.y}, ${turnX} ${turnY}`,
		`C ${turnX} ${firstGap + 30}, ${left} ${firstGap - 20}, ${left} ${firstGap + DROP}`
	];

	let x = left;
	for (const y of otherGaps) {
		const nextX = x === left ? right : left;
		const direction = Math.sign(nextX - x);
		const reach = direction * LOOP_WIDTH;
		segments.push(
			`L ${x} ${y - DROP}`,
			`C ${x} ${y}, ${middle - direction * 80} ${y}, ${middle} ${y}`,
			`C ${middle + reach} ${y}, ${middle + reach} ${y - LOOP_HEIGHT}, ${middle} ${y - LOOP_HEIGHT}`,
			`C ${middle - reach} ${y - LOOP_HEIGHT}, ${middle - reach} ${y}, ${middle} ${y}`,
			`C ${middle + direction * 80} ${y}, ${nextX} ${y}, ${nextX} ${y + DROP}`
		);
		x = nextX;
	}

	segments.push(
		`L ${x} ${to.y - DROP}`,
		`C ${x} ${to.y}, ${x + (to.x - x) * 0.3} ${to.y}, ${to.x} ${to.y}`
	);
	return segments.join(" ");
};
