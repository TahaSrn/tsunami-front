import type { Metadata } from "next";

export const SITE_URL = "https://sunamitkd.ir";
export const SITE_NAME = "باشگاه تکواندو سونامی";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  const image = "/tsunami-hero.webp";

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "fa_IR",
      type: "website",
      images: [
        {
          url: image,
          width: 1344,
          height: 756,
          alt: "تمرین تکواندو در باشگاه سونامی",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
