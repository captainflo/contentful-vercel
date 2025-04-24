import styled from 'styled-components';

// Define the interface for the props
interface TextProps {
  $mobile?: string;
  $tablet?: string;
  $desktop?: string;
  $color?: string;
  $backgroundColor?: string; 
  $fontFamily?: string;
  $desktopLetterSpacing?: string; 
  $tabletLetterSpacing?: string;  
  $mobileLetterSpacing?: string;  
  $letterSpacing?: string;
  $textTransform?: string;
  $textAlign?: string; 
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
  $borderRadius?: string; 
  $backdropFilter?: string; 
  $hoverBackgroundColor?: string; 
  $hoverTextColor?: string; 
  $border?: string;
  $desktopWidth?: string;
  $desktopHeight?: string;
  $tabletWidth?: string;
  $tabletHeight?: string;
  $mobileWidth?: string;
  $mobileHeight?: string;
  $hoverBorder?: string;
  $hoverIconColor ?: string;
}

// Use the interface in the styled component
export const Text = styled.div<TextProps>`
  font-size: ${({ $desktop }) => $desktop && `${$desktop}px`};
  color: ${({ $color }) => $color || 'inherit'};
  background-color: ${({ $backgroundColor }) => $backgroundColor || 'transparent'};
  font-family: ${({ $fontFamily }) =>
    $fontFamily === 'Sandals Bold'
      ? 'var(--font-sandals-bold)'
      : $fontFamily === 'Sandals Slab'
      ? 'var(--font-sandals-slab)'
      : $fontFamily === 'Sandals Regular'
      ? 'var(--font-sandals-regular)'
      : $fontFamily === 'Sandals Script'
      ? 'var(--font-sandals-script)'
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

  width: ${({ $desktopWidth }) => ($desktopWidth === 'auto' ? 'auto' : `${$desktopWidth || '0'}px`)};
  height: ${({ $desktopHeight }) => ($desktopHeight === 'auto' ? 'auto' : `${$desktopHeight || '0'}px`)};
  border: ${({ $border }) => $border || 'none'};

  &:hover {
    background: ${({ $hoverBackgroundColor, $backgroundColor }) => $hoverBackgroundColor || $backgroundColor}; 
    color: ${({ $hoverTextColor, $color }) => $hoverTextColor || $color}; 
    border: ${({ $hoverBorder, $border }) => $hoverBorder || $border || 'none'};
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
    font-size: ${({ $tablet }) => $tablet && `${$tablet}px`};
    width: ${({ $tabletWidth }) => ($tabletWidth === 'auto' ? 'auto' : `${$tabletWidth || '0'}px`)};
    height: ${({ $tabletHeight }) => ($tabletHeight === 'auto' ? 'auto' : `${$tabletHeight || '0'}px`)};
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
    font-size: ${({ $mobile }) => $mobile && `${$mobile}px`};
    width: ${({ $mobileWidth }) => ($mobileWidth === 'auto' ? 'auto' : `${$mobileWidth || '0'}px`)};
    height: ${({ $mobileHeight }) => ($mobileHeight === 'auto' ? 'auto' : `${$mobileHeight || '0'}px`)};
  }
`;

export default Text;