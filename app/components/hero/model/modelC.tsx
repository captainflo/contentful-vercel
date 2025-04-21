// Grid Syste
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'
import CTA from '@/app/components/cta/cta'
import Text from '../../text/text'


// uses an interface for type checking.
interface ModelCProps {
  title?: string
  image?: MainImageType
  description?: any
  cta?: any
  heading?: any
}

/* Model C - HeroBanner */
export const ModelC = ({ image, cta, heading, description }: ModelCProps) => {

  const contentType = image?.fields?.file?.contentType;
  const isVideo = contentType?.includes('video');
  const mediaUrl = isVideo ? `https:${image?.fields?.file?.url}`:  `${image?.fields?.file?.url}`;

  return (
    <Styles.Hero>
      <ContainerStyle id="model-C">
        <div className="content-wrapper">
          {heading && <Text {...heading.fields} />}
          {description && <Text {...description.fields} />}
          {cta && <CTA cta={cta} />}
        </div>
        <div className="image-wrapper">
          {mediaUrl && (
                          <div className="media-wrapper">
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
                                alt={image?.fields.title || ""}
                                width={image?.fields.file?.details.image?.width }
                                height={image?.fields.file?.details.image?.height}
                                src={mediaUrl}
                   
                              />
                            )}
                          </div>
                        )}
        </div>
      </ContainerStyle>
    </Styles.Hero>
  )
}

export default ModelC