import { MainImageType } from '@/lib/api';
import ContentfulImage from '@/lib/contentful-image';


interface HeroProps {
  title: string ;
  image: MainImageType;
}

export const Hero = ({ title, image }: HeroProps) => {
    console.log('image', image)
  return (
    <div>
        {title && <div>{title}</div>}
                {image && <ContentfulImage
                alt={image.fields.title || ""}
                 className="object-cover h-full rounded-full"
                width={48
                }
                height={48
                }
           
                priority={true}
                src={
                  image.fields.file?.url
                }
              />}
    </div>
  )
}

export default Hero
