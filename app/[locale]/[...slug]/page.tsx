

import { fetchCustomizedPage } from "@/lib/api";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import ComponentLookup from "@/app/components/component-look-up/component-look-up";


export default async function Home({ params }: any) {
	const lang = 'en'; // Lang

	// Fetch API CustomizedPage
	const customizedPage = await fetchCustomizedPage({
		preview: draftMode().isEnabled,
		locale: params.locale,
		slug: params.slug.join("/"),
	});

	if (!customizedPage) {
		// If a blog post can't be found,
		// tell Next.js to render a 404 page.
		return notFound();
	}	
    console.log('customizedPage', customizedPage);
	return (
        <div>
            {customizedPage &&
				customizedPage.blocks &&
				customizedPage.blocks.map((block, i) => {
					block = { ...block, lang };
					return <ComponentLookup block={block} key={i} />;
				})}
        </div>
			

	);
}
