import ModelB from './model/modelB';
import ModelC from './model/modelC';
import ModelA from './model/modelA';
import { MainImageType } from '@/app/types';


interface HeroProps {
  title: string;
  image: MainImageType;
  type: string;
  description?: any;
}

export const Hero = (props: HeroProps) => {
  const {type} = props
  console.log('props', props)
  return (
    <div>
        {type === 'model-A' && <ModelA {...props} />}
        {type === 'model-B' && <ModelB {...props} />}
        {type === 'model-C' && <ModelC {...props} />}
    </div>
  )
}

export default Hero
