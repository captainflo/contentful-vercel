'use client';

import * as Styles from './textStyles';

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
  border
}: TextProps) {
  // Safeguard to handle undefined or invalid size
  const [desktop, tablet, mobile] = size
    ? size.split(',').map(value => value.trim())
    : ['16', '14', '12']; // Default values for SSR and CSR

  // Parse padding shorthand
  const [paddingTop, paddingRight, paddingBottom, paddingLeft] = padding
    ? padding.split(',').map(value => value.trim())
    : ['0', '0', '0', '0']; // Default values for SSR and CSR


  // Parse margin shorthand
  const [marginTop, marginRight, marginBottom, marginLeft] = margin
    ? margin.split(',').map(value => value.trim())
    : ['0', '0', '0', '0']; // Default values for SSR and CSR

  return (
    <div>
      {text && (
        <Styles.Text
          $mobile={mobile}
          $tablet={tablet}
          $desktop={desktop}
          $hoverBackgroundColor={hoverBackgroundColor} 
          $hoverTextColor={hoverTextColor}
          $color={color}
          $backgroundColor={backgroundColor} 
          $fontFamily={fontFamily}
          $letterSpacing={letterSpacing}
          $textTransform={textTransform}
          $textAlign={textAlign} 
          $paddingTop={paddingTop}
          $paddingRight={paddingRight}
          $paddingBottom={paddingBottom}
          $paddingLeft={paddingLeft}
          $marginTop={marginTop}
          $marginRight={marginRight}
          $marginBottom={marginBottom}
          $marginLeft={marginLeft}
          $borderRadius={borderRadius} 
          $backdropFilter={backdropFilter} 
          $width={width} 
          $height={height}
          $border={border}
        >
          {text}
        </Styles.Text>
      )}
    </div>
  );
}
