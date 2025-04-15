'use client'

import Image from 'next/image'

interface ContentfulImageProps {
  src: string
  width?: number
  quality?: number
  [key: string]: any // For other props that might be passed
}

const contentfulLoader = ({ src, width, quality }: ContentfulImageProps) => {
  return `https:${src}?w=${width}&q=${quality || 75}`
}

export default function ContentfulImage(props: ContentfulImageProps) {
  return (
		<Image
			alt={props.alt}
			loader={contentfulLoader}
			placeholder="blur"
			blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAD0lEQVR42mOsqqqsZwACAAyJAe6N9PJiAAAAAElFTkSuQmCC"
			{...props}
		/>
	);
}
