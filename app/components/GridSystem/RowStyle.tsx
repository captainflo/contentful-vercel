import React from 'react'
import styled from 'styled-components'

export const RowWrapper = styled("div") <{
  $align?: string;
  $justify?: string;
  $gutter?: string;
}>`
  display: flex;
  flex-flow: row wrap;
  flex-grow: 0;
  flex-shrink: 0;
  align-items: ${({ $align }) => $align || 'normal'};
  justify-content: ${({ $justify }) => $justify || 'flex-start'};
  padding: ${({ $gutter }) => `0px ${$gutter || '0'}px`};
`

export const RowStyle = props => {
  const { id, gutter, className, style, align, justify } = props
  return (
    <RowWrapper
      id={id}
      $align={align}
      $justify={justify}
      style={style}
      className={className}
      $gutter={gutter}>
      {props.children}
    </RowWrapper>
  )
}

export default RowStyle
