import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { Document } from '@contentful/rich-text-types'

interface HeroProps {
  title: string | Document
}

export const Hero = ({ title }: HeroProps) => {
  return (
    <div>
      {typeof title === 'string' ? (
        title
      ) : (
        documentToReactComponents(title)
      )}
    </div>
  )
}

export default Hero
