// Grid System
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'
import CTA from '@/app/components/cta/cta'

// uses an interface for type checking.
interface ModelBProps {
  title?: string
  image?: MainImageType
  description?: any
  cta?: {
    fields?: {
      text?: string
      link?: string
    }
  }
}

/* Model B - HeroBanner */
export const ModelB = ({ image, title, description, cta }: ModelBProps) => {
  console.log('CTA Object:', cta);

  const mediaUrl = image?.fields?.file?.url ? `https:${image.fields.file.url}` : '';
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
              <div 
                className="background-image" 
                style={{ backgroundImage: `url(${mediaUrl})` }}
              />
            )}
          </Styles.BackgroundMedia>
        )}
        <div className="content-wrapper">
          {title && <div className="title">{title}</div>}
          {description && (
            <div className="description">
              {description}
            </div>
          )}
          {cta?.fields?.text && cta?.fields?.link && (
            <CTA text={cta.fields.text} link={cta.fields.link} />
          )}
        </div>
      </ContainerStyle>
    </Styles.Hero>
  )
}

export default ModelB
