// Grid Syste
import * as Styles from '../heroStyles'
import ContainerStyle from '@/app/components/GridSystem/ContainerStyle'
import RowStyle from '@/app/components/GridSystem/RowStyle'
import ColStyle from '@/app/components/GridSystem/ColStyle'
import ContentfulImage from '@/lib/contentful-image'
import { MainImageType } from '@/app/types'
import CTA from '@/app/components/cta/cta'


// uses an interface for type checking.
interface ModelAProps {
  title?: string
  image?: MainImageType
  description?: any
  cta?: any
}

/* Model A - HeroBanner */
export const ModelA = ({ image, title, description, cta }: ModelAProps) => {
  return (
    <Styles.Hero>
      <ContainerStyle id="model-A">
        <RowStyle className="row-model-A">
          <ColStyle lg={12} md={12} sm={12}>
            <div className="wrapper-text">
              {title && <div className="title">{title}</div>}
              {description && (
                <div className="description">
                  {description}
                </div>
              )}
              {cta && <CTA cta={cta} />}
              {image && <ContentfulImage
                alt={image.fields.title || ""}
                width={image.fields.file?.details.image?.width || 400}
                height={image.fields.file?.details.image?.height || 400}
                src={image.fields.file?.url || ""}
                priority
              />}
            </div>
          </ColStyle>
        </RowStyle>
      </ContainerStyle>
    </Styles.Hero>
  )
}

export default ModelA
