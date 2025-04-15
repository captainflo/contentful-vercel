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
export const ColStyle = props => {
  const { gutter, lg, md, sm, style, className, id, align, onClick, role, alt } = props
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
      alt={alt}
      // @ts-ignore
      onClick={onClick ? e => onClick(e) : null}>
      {props.children}
    </ColWrapper>
  )
}

export default ColStyle
