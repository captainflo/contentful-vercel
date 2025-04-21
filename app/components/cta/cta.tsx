import React from 'react';
import Link from 'next/link';
import Text from '../text/text'; // Import the Text component
import { CTA as CTAType } from '@/app/types';



interface Props {
  cta?: CTAType;
  text?: any; // Adjusted to handle the Contentful text object
  link?: string;
  variant?: 'primary' | 'secondary';
}

const CTA: React.FC<Props> = ({ text, link }) => {
  // If using Contentful CTA structure
  console.log('CTA props:', { text, link });

  if (text?.fields && link) {

    return (
        <Link href={link} passHref>
          <Text {...text.fields}/>
        </Link>
    );
  }

  return null;
};

export default CTA;