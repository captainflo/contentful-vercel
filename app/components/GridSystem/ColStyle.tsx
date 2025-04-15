import React from 'react'
import styled from 'styled-components'
import './col.scss'

export const ColWrapper = styled("div") <{
  $align?: string;
  $gutter?: string;
}>`
  box-sizing: border-box;
  min-height: 1px;
  position: relative;
  padding: ${({ $gutter }) => `0px ${$gutter || 30}px`};
  align-items: ${({
  $align }) => $align || 'normal'};
  margin-left: 0%;
  right: auto;
  left: auto;
`

interface ColStyleProps {
  gutter?: string;
  lg?: number;
  md?: number;
  sm?: number;
  style?: React.CSSProperties;
  className?: string;
  id?: string;
  align?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  role?: string;
  children?: React.ReactNode;
}

export const ColStyle: React.FC<ColStyleProps> = (props) => {
  const { gutter, lg, md, sm, style, className, id, align, onClick, role, children } = props
  const largeClassName = lg ? `lg-${lg}` : ''
  const medClassName = md ? `md-${md}` : ''
  const smClassName = sm ? `sm-${sm}` : ''
  // add class if (lg|| sm|| md)
  const allClasses = `${largeClassName} ${medClassName} ${smClassName}`
  return (
    <ColWrapper
      id={id}
      $align={align}
      style={style}
      className={`${className && className} ${allClasses}`}
      $gutter={gutter}
      role={role}
      onClick={onClick}>
      {children}
    </ColWrapper>
  )
}

export default ColStyle
