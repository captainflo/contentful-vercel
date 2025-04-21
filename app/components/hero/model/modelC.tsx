// Grid Syste
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'
import CTA from '@/app/components/cta/cta'


// uses an interface for type checking.
interface ModelCProps {
  title?: string
  image?: MainImageType
  description?: any
  cta?: any
}

/* Model C - HeroBanner */
export const ModelC = ({ image, title, description, cta }: ModelCProps) => {
  return (
    <Styles.Hero>
      <ContainerStyle id="model-C">
        <div className="content-wrapper">
          {title && <div className="title">{title}</div>}
          {description && (
            <div className="description">
              {description}
            </div>
          )}
          {cta && <CTA cta={cta} />}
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

export default ModelC