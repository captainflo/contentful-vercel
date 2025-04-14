"use client"
import React, { createElement } from 'react'
import Hero from '../hero/hero'


const Components = {
  hero: Hero,
}

const ComponentLookup = block => {
    console.log('block papi', 	block.block.sys.contentType?.sys.id)

  return typeof Components[
		block.block.sys.contentType?.sys.id
	] !== "undefined"
		? createElement(
				Components[block.block.sys.contentType?.sys.id],
				{...block.block.fields, lang: block.block.lang, translations: block.block.translations}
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
