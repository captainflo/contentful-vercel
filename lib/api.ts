import contentfulClient from "./contentfulClient";
import { MainImageType, HeaderTab } from '@/app/types';



// Interface Custom Page
interface CustomizedPageEntryType {
  name: string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  metaImage?: MainImageType;
  robots?: string[];
  blocks?: any[];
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


export async function fetchNavigation({ preview, locale, name }: { preview: boolean, locale: string, name: string }) {
  const contentful = contentfulClient({ preview });
  const navbar = await contentful.getEntries({
    content_type: "header",
    include: 2,
    limit: 1000,
    locale: locale === "en" ? "en-US" : locale
  });

  if (!navbar.items[0]) {
    return null;
  }

  const headerData = navbar.items[0].fields;
  const tabs = Array.isArray(headerData.tabs) ? headerData.tabs : null;
  console.log('Tabs:', tabs);
  return {
    logo: headerData.logo,
    linkLogo: headerData.linkLogo,
    tabs: parseContentfulNavbar(tabs)
  };
}

// A function to transform a Contentful Navbar into our own Navbar object.
export function parseContentfulNavbar(navigation: any[] | null | undefined): HeaderTab[] | null {
  if (!navigation || !Array.isArray(navigation)) {
    return null;
  }
  return navigation.map((nav) => ({
    sys: {
      id: nav.sys.id,
      type: nav.sys.type
    },
    fields: {
      label: nav.fields?.label || '',
      link: nav.fields?.links?.[0]?.fields?.link || ''
    }
  }));
}