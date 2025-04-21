import { Inter } from "next/font/google";
import { CMS_NAME } from "@/lib/constants";
import { fetchNavigation } from "@/lib/api";
import { draftMode } from "next/headers";
import Header from "@/app/components/header/header";
import StyledComponentsRegistry from './components/StyledComponentsRegistry';
import './globals.css';
import './fonts/fonts.css'

export const metadata = {
  title: `Next.js and ${CMS_NAME} Example`,
  description: `This is a blog built with Next.js and ${CMS_NAME}.`,
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch navigation data at the layout level
  const navigation = await fetchNavigation({
    preview: (await draftMode()).isEnabled,
    locale: 'en-US', // Default locale
    name: "main-navigation"
  });

  return (
    <html lang="en" className={`${inter.variable} font-sandals-slab`}>
      <body>
        <StyledComponentsRegistry>
          {navigation && <Header navigation={navigation} />}
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
