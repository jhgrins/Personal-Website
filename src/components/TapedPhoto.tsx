type TapedPhotoProps = {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption?: string;
	lazy?: boolean;
	className: string;
	tapeClassName: string;
};

export const TapedPhoto = ({
	src,
	alt,
	width,
	height,
	caption,
	lazy,
	className,
	tapeClassName
}: TapedPhotoProps) => (
	<figure
		className={`relative border-2 border-ink bg-card transition-transform duration-300 hover:rotate-0 ${className}`}
	>
		<div
			aria-hidden="true"
			className={`absolute left-1/2 -translate-x-1/2 -rotate-6 opacity-90 ${tapeClassName}`}
		/>
		<img
			src={src}
			alt={alt}
			width={width}
			height={height}
			loading={lazy ? "lazy" : "eager"}
			className="block h-auto w-full"
		/>
		{caption && (
			<figcaption className="pt-2 text-center font-display text-lg font-bold sm:text-2xl">
				{caption}
			</figcaption>
		)}
	</figure>
);
