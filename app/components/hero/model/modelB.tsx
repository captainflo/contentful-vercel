// Grid System
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'
import CTA from '@/app/components/cta/cta'
import Text from '../../text/text'

// uses an interface for type checking.
interface ModelBProps {
  title?: string
  image?: MainImageType
  description?: any
  heading?: any;
  cta?: {
    fields?: {
      text?: string
      link?: string
    }
  }
}

/* Model B - HeroBanner */
export const ModelB = ({ image, heading, description, cta }: ModelBProps) => {

  const mediaUrl = image?.fields?.file?.url ;
  const contentType = image?.fields?.file?.contentType;
  const isVideo = contentType?.includes('video');


  return (
    <Styles.Hero>
      <ContainerStyle fluid={'maxFluid'} id="model-B">
        {mediaUrl && (
          <Styles.BackgroundMedia>
            {isVideo ? (
              <video
                className="background-video"
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', height: '100%' }}
              >
                <source src={mediaUrl} type={contentType} />
                Your browser does not support the video tag.
              </video>
            ) : (
              <ContentfulImage
                alt={image.fields.title || ""}
                width={image.fields.file?.details.image?.width || 800}
                height={image.fields.file?.details.image?.height || 600}
                src={mediaUrl}
                priority
              />
            )}
          </Styles.BackgroundMedia>
        )}
        <div className="content-wrapper">
          {heading && <Text {...heading.fields} />}
          {description && <Text {...description.fields} />}
          {/* {description && <Text {...description} />} */}
          {cta?.fields?.text && cta?.fields?.link && (
            <CTA text={cta.fields.text} link={cta.fields.link} />
          )}
        </div>
      </ContainerStyle>
    </Styles.Hero>
  )
}

export default ModelB
