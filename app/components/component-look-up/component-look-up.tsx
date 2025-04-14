"use client"
import React, { createElement } from 'react'
import Hero from '../hero/hero'
// import PostPage from '../posts/page'


const Components = {
  hero: Hero,
//   post: PostPage
}

const ComponentLookup = block => {
    return typeof Components[
          block.block.sys.contentType?.sys.id
      ] !== "undefined"
          ? createElement(
                  Components[block.block.sys.contentType?.sys.id],
                  {...block.block.fields}
            )
          : createElement(
                  () => (
                      <div>
                          the {block.block.sys.contentType?.sys.id}{" "}
                          component has not been created yet
                      </div>
                  ),
                  {
                      key: block.block.sys.id,
                  }
            );
  }

export default ComponentLookup
