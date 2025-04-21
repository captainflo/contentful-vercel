"use client"
import React, { createElement } from 'react'
import Hero from '../hero/hero'
import Content from '../content/content'
import { Block } from '@/app/types'
import CTA from '../cta/cta'
// import PostPage from '../posts/page'

// Define the components map with proper types
const Components: Record<string, React.ComponentType<any>> = {
  hero: Hero,
  content: Content,
  cta: CTA
//   post: PostPage
}

const ComponentLookup = ({ block }: { block: Block }) => {
  const contentType = block.sys.contentType?.sys.id;
  
  if (!contentType || !Components[contentType]) {
    return (
      <div>
        The {contentType} component has not been created yet
      </div>
    );
  }

  return createElement(
    Components[contentType],
    { ...block.fields }
  );
}

export default ComponentLookup
