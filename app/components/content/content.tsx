'use client';

import { MainImageType } from '@/app/types';
import ContentfulImage from '@/lib/contentful-image';
import Text from '../text/text';
import styled from 'styled-components';

interface ContentProps {
  title: string;
  image: MainImageType;
  text: {
    fields: {
      text: string;
      size: string;
    };
  };
  secondText: string;
}

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Title = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

const ImageContainer = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
`;

const SecondText = styled.div`
  font-size: 1rem;
  color: #666;
`;

export const Content = ({ title, image, text, secondText }: ContentProps) => {
  return (
    <ContentContainer>
      {title && <Title>{title}</Title>}
      {image && (
        <ImageContainer>
          <ContentfulImage
            alt={image.fields.title || ""}
            width={48}
            height={48}
            priority={true}
            src={image.fields.file?.url}
          />
        </ImageContainer>
      )}
      {text && text.fields && (
        <div>
          <Text text={text.fields.text} size={text.fields.size} />
        </div>
      )}
      {secondText && <SecondText>{secondText}</SecondText>}
    </ContentContainer>
  );
};

export default Content;
