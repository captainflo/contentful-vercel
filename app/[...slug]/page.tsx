import { fetchCustomizedPage } from "@/lib/api";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import ComponentLookup from "@/app/components/component-look-up/component-look-up";

type PageProps = {
	params: {
		slug: string[];
		locale?: string;
	};
	searchParams: { [key: string]: string | string[] | undefined };
};

export default async function Home({ params }: PageProps) {
	// Ensure params are properly awaited
	const { locale = 'en-US', slug } = await Promise.resolve(params);
	// Fetch API CustomizedPage
	const customizedPage = await fetchCustomizedPage({
		preview: (await draftMode()).isEnabled,
		locale,
		slug: slug.join("/"),
	});

	if (!customizedPage) {
		// If a blog post can't be found,
		// tell Next.js to render a 404 page.
		return notFound();
	}	
	return (
        <div>
            {customizedPage &&
				customizedPage.blocks &&
				customizedPage.blocks.map((block, i) => {
					return <ComponentLookup block={block} key={i} />;
				})}
        </div>
	);
}
