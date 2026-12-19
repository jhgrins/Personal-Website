import louis from "../assets/louis.jpg";
import oliver from "../assets/oliver.jpg";
import { SleepyCat } from "./SleepyCat";
import { TapedPhoto } from "./TapedPhoto";

const photoStyle = "w-1/2 max-w-64 p-2 pb-2 sm:p-3 sm:pb-3";
const tapeStyle = "-top-3 h-6 w-20 sm:w-24";

export const MyCats = () => (
	<section id="cats" aria-label="My cats" className="scroll-mt-10 pt-24 pb-10">
		<div className="mb-16 flex justify-center gap-4 sm:gap-12">
			<TapedPhoto
				src={louis}
				alt="Louis XVI, a fluffy black and white cat, sprawled belly-up on a wood floor"
				width={560}
				height={560}
				caption="Louis XVI"
				lazy
				className={`-rotate-3 ${photoStyle}`}
				tapeClassName={`bg-yarn ${tapeStyle}`}
			/>
			<TapedPhoto
				src={oliver}
				alt="Oliver, a cream-colored cat, resting on a flowery pillow"
				width={560}
				height={560}
				caption="Oliver"
				lazy
				className={`rotate-2 ${photoStyle}`}
				tapeClassName={`bg-mint ${tapeStyle}`}
			/>
		</div>
		<SleepyCat />
	</section>
);
