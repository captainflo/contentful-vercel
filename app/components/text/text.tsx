'use client';

import { MainImageType } from '@/app/types';
import * as Styles from './textStyles';
import ContentfulImage from '@/lib/contentful-image';

interface TextProps {
  text: string;
  size?: string; 
  color?: string;
  backgroundColor?: string; 
  fontFamily?: string;
  letterSpacing?: string; 
  textTransform?: string; 
  textAlign?: string;    
  padding?: string; 
  margin?: string; 
  borderRadius?: string; 
  backdropFilter?: string; 
  hoverBackgroundColor?: string; 
  hoverTextColor?: string; 
  width?: string; 
  height?: string; 
  border?: string; 
  icon: MainImageType;
  iconPosition: string;
  hoverIconColor: string;
  hoverBorder: string;
}

export default function Text({
  text,
  size,
  color,
  backgroundColor,
  fontFamily,
  letterSpacing,
  textTransform, 
  textAlign,    
  padding,
  margin,
  borderRadius, 
  backdropFilter, 
  hoverBackgroundColor,
  hoverTextColor, 
  width,
  height,
  border,
  iconPosition,
  icon,
  hoverIconColor,
  hoverBorder,
}: TextProps) {
  // Safeguard to handle undefined or invalid size
  const [desktop, tablet, mobile] = size
    ? size.split('|').map(value => value.trim())
    : ['16', '14', '12']; // Default values for SSR and CSR

  // Parse padding shorthand for desktop, tablet, and mobile
  const [desktopPadding, tabletPadding, mobilePadding] = padding
    ? padding.split('|').map(breakpoint => breakpoint.trim())
    : ['0,0,0,0', '0,0,0,0', '0,0,0,0']; // Default values

  const [desktopPaddingTop, desktopPaddingRight, desktopPaddingBottom, desktopPaddingLeft] = desktopPadding.split(',').map(value => value.trim());
  const [tabletPaddingTop, tabletPaddingRight, tabletPaddingBottom, tabletPaddingLeft] = tabletPadding.split(',').map(value => value.trim());
  const [mobilePaddingTop, mobilePaddingRight, mobilePaddingBottom, mobilePaddingLeft] = mobilePadding.split(',').map(value => value.trim());

  // Parse margin shorthand for desktop, tablet, and mobile
  const [desktopMargin, tabletMargin, mobileMargin] = margin
    ? margin.split('|').map(breakpoint => breakpoint.trim())
    : ['0,0,0,0', '0,0,0,0', '0,0,0,0']; // Default values

  const [desktopMarginTop, desktopMarginRight, desktopMarginBottom, desktopMarginLeft] = desktopMargin.split(',').map(value => value.trim());
  const [tabletMarginTop, tabletMarginRight, tabletMarginBottom, tabletMarginLeft] = tabletMargin.split(',').map(value => value.trim());
  const [mobileMarginTop, mobileMarginRight, mobileMarginBottom, mobileMarginLeft] = mobileMargin.split(',').map(value => value.trim());

  // Parse letterSpacing for desktop, tablet, and mobile
  const [desktopLetterSpacing, tabletLetterSpacing, mobileLetterSpacing] = letterSpacing
    ? letterSpacing.split('|').map(value => value.trim())
    : ['0', '0', '0']; // Default values

  // Parse width for desktop, tablet, and mobile
  const [desktopWidth, tabletWidth, mobileWidth] = width
    ? width.split('|').map(value => value.trim())
    : ['auto', 'auto', 'auto']; // Default values

  // Parse height for desktop, tablet, and mobile
  const [desktopHeight, tabletHeight, mobileHeight] = height
    ? height.split('|').map(value => value.trim())
    : ['auto', 'auto', 'auto']; // Default values
  
  const mediaUrl = icon?.fields?.file?.url;

  return (
    <div >
      {text && (
        <Styles.Text
          $mobile={mobile}
          $tablet={tablet}
          $desktop={desktop}
          $hoverBackgroundColor={hoverBackgroundColor} 
          $hoverTextColor={hoverTextColor}
          $hoverBorder={hoverBorder} 
          $color={color}
          $backgroundColor={backgroundColor} 
          $fontFamily={fontFamily}
          $desktopLetterSpacing={desktopLetterSpacing}
          $tabletLetterSpacing={tabletLetterSpacing}
          $mobileLetterSpacing={mobileLetterSpacing}
          $textTransform={textTransform} 
          $textAlign={textAlign}        
          // Desktop padding
          $desktopPaddingTop={desktopPaddingTop}
          $desktopPaddingRight={desktopPaddingRight}
          $desktopPaddingBottom={desktopPaddingBottom}
          $desktopPaddingLeft={desktopPaddingLeft}
          // Tablet padding
          $tabletPaddingTop={tabletPaddingTop}
          $tabletPaddingRight={tabletPaddingRight}
          $tabletPaddingBottom={tabletPaddingBottom}
          $tabletPaddingLeft={tabletPaddingLeft}
          // Mobile padding
          $mobilePaddingTop={mobilePaddingTop}
          $mobilePaddingRight={mobilePaddingRight}
          $mobilePaddingBottom={mobilePaddingBottom}
          $mobilePaddingLeft={mobilePaddingLeft}
          // Desktop margin
          $desktopMarginTop={desktopMarginTop}
          $desktopMarginRight={desktopMarginRight}
          $desktopMarginBottom={desktopMarginBottom}
          $desktopMarginLeft={desktopMarginLeft}
          // Tablet margin
          $tabletMarginTop={tabletMarginTop}
          $tabletMarginRight={tabletMarginRight}
          $tabletMarginBottom={tabletMarginBottom}
          $tabletMarginLeft={tabletMarginLeft}
          // Mobile margin
          $mobileMarginTop={mobileMarginTop}
          $mobileMarginRight={mobileMarginRight}
          $mobileMarginBottom={mobileMarginBottom}
          $mobileMarginLeft={mobileMarginLeft}
          // Border
          $border={border}
          // Width
          $desktopWidth={desktopWidth}
          $tabletWidth={tabletWidth}
          $mobileWidth={mobileWidth}
          // Height
          $desktopHeight={desktopHeight}
          $tabletHeight={tabletHeight}
          $mobileHeight={mobileHeight}
          $borderRadius={borderRadius} 
          $backdropFilter={backdropFilter}
          // Icon properties
          $hoverIconColor={hoverIconColor}

        >
          <div style={{ display: 'flex', flexDirection: iconPosition === 'Left' ? 'row-reverse' : 'row', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
          {text}  
          {icon && 
          <ContentfulImage
            alt={icon?.fields.title || ""}
            width={icon?.fields.file?.details.image?.width || 800}
            height={icon?.fields.file?.details.image?.height || 600}
            src={mediaUrl}
            priority
          />
          }
          </div>
        </Styles.Text>
      )}
    </div>
  );
}
