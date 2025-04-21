'use client';

import styled from 'styled-components';

interface TextProps {
  text: string;
  size: string;
}

const TextContainer = styled.div`
  color: #333;
  line-height: 1.5;
`;

const TextContent = styled.div<{ mobile: string; tablet: string; desktop: string }>`
  font-size: ${props => props.mobile}px;
  color: inherit;
  
  @media (min-width: 768px) {
    font-size: ${props => props.tablet}px;
  }
  
  @media (min-width: 1024px) {
    font-size: ${props => props.desktop}px;
  }
`;

export default function Text({ text, size }: TextProps) {
  const [mobile, tablet, desktop] = JSON.parse(size);
  
  return (
    <TextContainer>
      {text && (
        <TextContent mobile={mobile} tablet={tablet} desktop={desktop}>
          {text}
        </TextContent>
      )}
    </TextContainer>
  );
}
