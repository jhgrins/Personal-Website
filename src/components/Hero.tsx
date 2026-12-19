import portrait from "../assets/josette.jpg";
import { Sparkles } from "./Sparkles";
import { TapedPhoto } from "./TapedPhoto";

export const Hero = () => (
	<section className="flex flex-col items-center gap-12 pt-14 text-center md:flex-row md:justify-between md:text-left">
		<div className="order-last max-w-lg md:order-first">
			<h1 className="font-display text-6xl leading-[0.95] font-extrabold tracking-tight lg:text-8xl">
				Josette Grinslade
			</h1>
			<p data-yarn-around className="mt-6 font-display text-2xl leading-snug font-medium text-balance lg:text-3xl">
				I'm a software engineer passionate about crafts,{" "}
				<a
					href="#cats"
					data-yarn-start
					className="border-b-3 border-yarn font-bold"
				>
					cats
				</a>
				{/* Ends the line at "cats" so the yarn has a clear way out. */}
				<br />
				and spreading{" "}
				<span className="whitespace-nowrap">
					whimsy!
					<Sparkles />
				</span>
			</p>
		</div>
		<TapedPhoto
			src={portrait}
			alt="Josette in a blue bandana, biting into a slice of pizza on the grass in front of a church. The pizza box says Respect the Craft."
			width={800}
			height={1000}
			className="w-60 shrink-0 rotate-3 p-3 pb-10 sm:w-72 lg:w-80"
			tapeClassName="-top-4 h-8 w-28 bg-mint"
		/>
	</section>
);
