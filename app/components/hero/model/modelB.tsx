// Grid Syste
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'


// uses an interface for type checking.
interface ModelBProps {
  title?: string
  image?: MainImageType
  description?: any
}

/* Model B - HeroBanner */
export const ModelB = ({ image, title, description }: ModelBProps) => {
  return (
    <Styles.Hero>
      <ContainerStyle id="model-B">
        <div className="content-wrapper">
          {title && <div className="title">{title}</div>}
          {description && (
            <div className="description">
              {description}
             
            </div>
          )}
        </div>
        <div className="image-wrapper">
          {image && (
            <ContentfulImage
              alt={image.fields.title || ""}
              width={image.fields.file?.details.image?.width || 800}
              height={image.fields.file?.details.image?.height || 600}
              src={image.fields.file?.url || ""}
              priority
            />
          )}
        </div>
      </ContainerStyle>
    </Styles.Hero>
  )
}

export default ModelB
