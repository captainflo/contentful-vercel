import { fetchCustomizedPage } from "@/lib/api";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import ComponentLookup from "@/app/components/component-look-up/component-look-up";
import { Block } from "@/app/types";

type PageProps = {
	params: Promise<{
		slug: string[];
		locale?: string;
	}>;
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ params, searchParams }: PageProps) {
	// Await both params and searchParams
	const [resolvedParams] = await Promise.all([
		params,
		searchParams
	]);
	
	const { locale = 'en-US', slug } = resolvedParams;
	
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
				customizedPage.blocks.map((block: Block, i: number) => {
					return <ComponentLookup block={block} key={i} />;
				})}
        </div>
	);
}
