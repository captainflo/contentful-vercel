import styled from 'styled-components';

// Define the interface for the props
interface TextProps {
  $mobile?: string;
  $tablet?: string;
  $desktop?: string;
  $color?: string;
  $backgroundColor?: string; // New background color prop
  $fontFamily?: string;
  $letterSpacing?: string;
  $textTransform?: string;
  $textAlign?: string; // New text-align prop
  $paddingTop?: string;
  $paddingRight?: string;
  $paddingBottom?: string;
  $paddingLeft?: string;
  $marginTop?: string;
  $marginRight?: string;
  $marginBottom?: string;
  $marginLeft?: string;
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
  font-size: ${({ $mobile }) => $mobile && `${$mobile}px`};
  color: ${({ $color }) => $color || 'inherit'};
  background-color: ${({ $backgroundColor }) => $backgroundColor || 'transparent'};
  font-family: ${({ $fontFamily }) =>
    $fontFamily === 'Sandals Bold'
      ? 'var(--font-sandals-bold)'
      : $fontFamily === 'Sandals Regular'
      ? 'var(--font-sandals-slab)'
      : 'var(--font-inter)'};
  letter-spacing: ${({ $letterSpacing }) => ($letterSpacing ? `${$letterSpacing}px` : 'normal')};
  text-transform: ${({ $textTransform }) => $textTransform || 'none'};
  text-align: ${({ $textAlign }) => $textAlign || 'left'}; 
  padding: ${({ $paddingTop, $paddingRight, $paddingBottom, $paddingLeft }) =>
    `${$paddingTop === 'auto' ? 'auto' : `${$paddingTop || '0'}px`} ${
      $paddingRight === 'auto' ? 'auto' : `${$paddingRight || '0'}px`
    } ${$paddingBottom === 'auto' ? 'auto' : `${$paddingBottom || '0'}px`} ${
      $paddingLeft === 'auto' ? 'auto' : `${$paddingLeft || '0'}px`
    }`};
  margin: ${({ $marginTop, $marginRight, $marginBottom, $marginLeft }) =>
    `${$marginTop === 'auto' ? 'auto' : `${$marginTop || '0'}px`} ${
      $marginRight === 'auto' ? 'auto' : `${$marginRight || '0'}px`
    } ${$marginBottom === 'auto' ? 'auto' : `${$marginBottom || '0'}px`} ${
      $marginLeft === 'auto' ? 'auto' : `${$marginLeft || '0'}px`
    }`};
  border-radius: ${({ $borderRadius }) => ($borderRadius ? `${$borderRadius}px` : '0px')}; 
  backdrop-filter: ${({ $backdropFilter }) => $backdropFilter || 'none'}; 
  width: ${({ $width }) => ($width ? `${$width}px` : 'auto')}; 
  height: ${({ $height }) => ($height ? `${$height}px` : 'auto')}; 
  border: ${({ $border }) => $border || 'none'}; // Apply border

  &:hover {
    background: ${({ $hoverBackgroundColor, $backgroundColor }) => $hoverBackgroundColor || $backgroundColor}; 
    color: ${({ $hoverTextColor, $color }) => $hoverTextColor || $color}; 
  }

  @media (min-width: 768px) {
    font-size: ${({ $tablet }) => $tablet && `${$tablet}px`};
  }

  @media (min-width: 1024px) {
    font-size: ${({ $desktop }) => $desktop && `${$desktop}px`};
  }
`;

export default Text;