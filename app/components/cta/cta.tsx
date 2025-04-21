import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import Text from '../text/text'; // Import the Text component
import { CTA as CTAType } from '@/app/types';

const CTAContainer = styled.div`
  margin-top: 2rem;
`;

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
      <CTAContainer>
        <Link href={link} passHref>
          <Text {...text.fields}/>
        </Link>
      </CTAContainer>
    );
  }

  return null;
};

export default CTA;