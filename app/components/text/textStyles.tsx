import styled from 'styled-components';

// Define the interface for the props
interface TextProps {
  $mobile?: string;
  $tablet?: string;
  $desktop?: string;
  $color?: string;
  $backgroundColor?: string; // New background color prop
  $fontFamily?: string;
  $desktopLetterSpacing?: string; // Letter-spacing for desktop
  $tabletLetterSpacing?: string;  // Letter-spacing for tablet
  $mobileLetterSpacing?: string;  // Letter-spacing for mobile
  $letterSpacing?: string;
  $textTransform?: string;
  $textAlign?: string; // New text-align prop
  $desktopPaddingTop?: string;
  $desktopPaddingRight?: string;
  $desktopPaddingBottom?: string;
  $desktopPaddingLeft?: string;
  $tabletPaddingTop?: string;
  $tabletPaddingRight?: string;
  $tabletPaddingBottom?: string;
  $tabletPaddingLeft?: string;
  $mobilePaddingTop?: string;
  $mobilePaddingRight?: string;
  $mobilePaddingBottom?: string;
  $mobilePaddingLeft?: string;
  $desktopMarginTop?: string;
  $desktopMarginRight?: string;
  $desktopMarginBottom?: string;
  $desktopMarginLeft?: string;
  $tabletMarginTop?: string;
  $tabletMarginRight?: string;
  $tabletMarginBottom?: string;
  $tabletMarginLeft?: string;
  $mobileMarginTop?: string;
  $mobileMarginRight?: string;
  $mobileMarginBottom?: string;
  $mobileMarginLeft?: string;
  $borderRadius?: string; // New border-radius prop
  $backdropFilter?: string; // New backdrop-filter prop
  $hoverBackgroundColor?: string; // New hover background color prop
  $hoverTextColor?: string; // New hover text color prop
  $width?: string; // Width prop
  $height?: string; // Height prop
  $border?: string; // New border prop
}

// Use the interface in the styled component
export const Text = styled.div<TextProps>`
  font-size: ${({ $desktop }) => $desktop && `${$desktop}px`};
  color: ${({ $color }) => $color || 'inherit'};
  background-color: ${({ $backgroundColor }) => $backgroundColor || 'transparent'};
  font-family: ${({ $fontFamily }) =>
    $fontFamily === 'Sandals Bold'
      ? 'var(--font-sandals-bold)'
      : $fontFamily === 'Sandals Regular'
      ? 'var(--font-sandals-slab)'
      : 'var(--font-inter)'};
  text-transform: ${({ $textTransform }) => $textTransform || 'none'};
  text-align: ${({ $textAlign }) => $textAlign || 'left'};

  // Desktop letter-spacing
  letter-spacing: ${({ $desktopLetterSpacing }) => ($desktopLetterSpacing === 'auto' ? 'auto' : `${$desktopLetterSpacing || '0'}px`)};

  // Desktop padding
  padding-top: ${({ $desktopPaddingTop }) => ($desktopPaddingTop === 'auto' ? 'auto' : `${$desktopPaddingTop || '0'}px`)};
  padding-right: ${({ $desktopPaddingRight }) => ($desktopPaddingRight === 'auto' ? 'auto' : `${$desktopPaddingRight || '0'}px`)};
  padding-bottom: ${({ $desktopPaddingBottom }) => ($desktopPaddingBottom === 'auto' ? 'auto' : `${$desktopPaddingBottom || '0'}px`)};
  padding-left: ${({ $desktopPaddingLeft }) => ($desktopPaddingLeft === 'auto' ? 'auto' : `${$desktopPaddingLeft || '0'}px`)};

  // Desktop margin
  margin-top: ${({ $desktopMarginTop }) => ($desktopMarginTop === 'auto' ? 'auto' : `${$desktopMarginTop || '0'}px`)};
  margin-right: ${({ $desktopMarginRight }) => ($desktopMarginRight === 'auto' ? 'auto' : `${$desktopMarginRight || '0'}px`)};
  margin-bottom: ${({ $desktopMarginBottom }) => ($desktopMarginBottom === 'auto' ? 'auto' : `${$desktopMarginBottom || '0'}px`)};
  margin-left: ${({ $desktopMarginLeft }) => ($desktopMarginLeft === 'auto' ? 'auto' : `${$desktopMarginLeft || '0'}px`)};

  border-radius: ${({ $borderRadius }) => ($borderRadius ? `${$borderRadius}px` : '0px')}; 
  backdrop-filter: ${({ $backdropFilter }) => $backdropFilter || 'none'}; 
  width: ${({ $width }) => ($width ? `${$width}px` : 'auto')}; 
  height: ${({ $height }) => ($height ? `${$height}px` : 'auto')}; 
  border: ${({ $border }) => $border || 'none'}; // Apply border

  &:hover {
    background: ${({ $hoverBackgroundColor, $backgroundColor }) => $hoverBackgroundColor || $backgroundColor}; 
    color: ${({ $hoverTextColor, $color }) => $hoverTextColor || $color}; 
  }

  // Tablet styles
  @media (max-width: 1024px) {
    letter-spacing: ${({ $tabletLetterSpacing }) => ($tabletLetterSpacing === 'auto' ? 'auto' : `${$tabletLetterSpacing || '0'}px`)};
    padding-top: ${({ $tabletPaddingTop }) => ($tabletPaddingTop === 'auto' ? 'auto' : `${$tabletPaddingTop || '0'}px`)};
    padding-right: ${({ $tabletPaddingRight }) => ($tabletPaddingRight === 'auto' ? 'auto' : `${$tabletPaddingRight || '0'}px`)};
    padding-bottom: ${({ $tabletPaddingBottom }) => ($tabletPaddingBottom === 'auto' ? 'auto' : `${$tabletPaddingBottom || '0'}px`)};
    padding-left: ${({ $tabletPaddingLeft }) => ($tabletPaddingLeft === 'auto' ? 'auto' : `${$tabletPaddingLeft || '0'}px`)};
    margin-top: ${({ $tabletMarginTop }) => ($tabletMarginTop === 'auto' ? 'auto' : `${$tabletMarginTop || '0'}px`)};
    margin-right: ${({ $tabletMarginRight }) => ($tabletMarginRight === 'auto' ? 'auto' : `${$tabletMarginRight || '0'}px`)};
    margin-bottom: ${({ $tabletMarginBottom }) => ($tabletMarginBottom === 'auto' ? 'auto' : `${$tabletMarginBottom || '0'}px`)};
    margin-left: ${({ $tabletMarginLeft }) => ($tabletMarginLeft === 'auto' ? 'auto' : `${$tabletMarginLeft || '0'}px`)};
  }

  // Mobile styles
  @media (max-width: 768px) {
    letter-spacing: ${({ $mobileLetterSpacing }) => ($mobileLetterSpacing === 'auto' ? 'auto' : `${$mobileLetterSpacing || '0'}px`)};
    padding-top: ${({ $mobilePaddingTop }) => ($mobilePaddingTop === 'auto' ? 'auto' : `${$mobilePaddingTop || '0'}px`)};
    padding-right: ${({ $mobilePaddingRight }) => ($mobilePaddingRight === 'auto' ? 'auto' : `${$mobilePaddingRight || '0'}px`)};
    padding-bottom: ${({ $mobilePaddingBottom }) => ($mobilePaddingBottom === 'auto' ? 'auto' : `${$mobilePaddingBottom || '0'}px`)};
    padding-left: ${({ $mobilePaddingLeft }) => ($mobilePaddingLeft === 'auto' ? 'auto' : `${$mobilePaddingLeft || '0'}px`)};
    margin-top: ${({ $mobileMarginTop }) => ($mobileMarginTop === 'auto' ? 'auto' : `${$mobileMarginTop || '0'}px`)};
    margin-right: ${({ $mobileMarginRight }) => ($mobileMarginRight === 'auto' ? 'auto' : `${$mobileMarginRight || '0'}px`)};
    margin-bottom: ${({ $mobileMarginBottom }) => ($mobileMarginBottom === 'auto' ? 'auto' : `${$mobileMarginBottom || '0'}px`)};
    margin-left: ${({ $mobileMarginLeft }) => ($mobileMarginLeft === 'auto' ? 'auto' : `${$mobileMarginLeft || '0'}px`)};
  }
`;

export default Text;