import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { CTA as CTAType } from '@/app/types';

const CTAContainer = styled.div`
  margin-top: 2rem;
`;

const Button = styled(Link)<{ variant?: 'primary' | 'secondary' }>`
  display: inline-block;
  padding: 1rem 2rem;
  border-radius: 75px;
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(15px);
  color: #F8F0DB;
  font-family: var(--font-sandals-sans);
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  @media (max-width: 768px) {
    padding: 0.8rem 1.6rem;
    font-size: 16px;
  }
`;

interface Props {
  cta?: CTAType;
  text?: string;
  link?: string;
  variant?: 'primary' | 'secondary';
}

const CTA: React.FC<Props> = ({ cta, text, link, variant = 'primary' }) => {
  // If using Contentful CTA structure
  if (cta?.fields) {
    return (
      <CTAContainer>
        <Button 
          href={cta.fields.link} 
          variant={cta.fields.variant || variant}
        >
          {cta.fields.text}
        </Button>
      </CTAContainer>
    );
  }

  // If using direct text and link props
  if (text && link) {
    return (
      <CTAContainer>
        <Button 
          href={link} 
          variant={variant}
        >
          {text}
        </Button>
      </CTAContainer>
    );
  }

  return null;
};

export default CTA; 