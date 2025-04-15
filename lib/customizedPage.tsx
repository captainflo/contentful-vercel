import { Block, MainImageType } from "@/app/types";
import contentfulClient from "./contentfulClient";

// Interface Custom Page
interface CustomizedPageEntryType {
    name: string;
    slug: string;
    metaTitle?: string;
    metaDescription?: string;
    metaImage?: MainImageType;
    robots?: string[];
    blocks?: Block;
}

// A function to transform a Contentful Custom Page post
// into our own Custom Page object.
export function parseContentfulCustomizedPage(
    customizedPageEntry: any
): CustomizedPageEntryType | null {
    if (!customizedPageEntry) {
        return null;
    }
    return {
        name: customizedPageEntry.fields.name || "",
        slug: customizedPageEntry.fields.slug,
        metaTitle: customizedPageEntry.fields.metaTitle || "",
        metaImage: customizedPageEntry.fields.mainImage || null,
        metaDescription: customizedPageEntry.fields.metaDescription || "",
        robots: customizedPageEntry.fields.robots || null,
        blocks: customizedPageEntry.fields.blocks || null,
    };
}

interface FetchCustomizedPageOptions {
    slug: string;
    preview: boolean;
    locale: string;
}

// A function to fetch a single Custom Page  by its slug.
// Optionally uses the Contentful content preview.
export async function fetchCustomizedPage({
    slug,
    preview,
    locale,
}: FetchCustomizedPageOptions) {
    const contentful = contentfulClient({ preview });
    const customizedPageResult = await contentful
        .getEntries({
            content_type: "customizedPage",
            "fields.slug": slug,
            include: 10,
        })
        .then(async (res) => {
            if (!res.items[0]?.sys.id) {
                return null;
            }
            // Get variations of Custom Page  in other languages;
            // Pull in english version first, then get localized version here
            const customizedPageResultById = await contentful.getEntry(
                res.items[0]?.sys.id,
                { locale: locale === "en" ? "en-US" : locale, include: 10 },
            );
            return customizedPageResultById;
        });
    return parseContentfulCustomizedPage(customizedPageResult);

}


