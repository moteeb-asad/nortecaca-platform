import { ReactNode } from "react";

export type MultiImageTextSectionProps = {
  imageSrc: string;
  imageAlt: string;
  title: ReactNode;
  description: ReactNode;
  ctaText: string;
  ctaHref: string;
};

export type ImageTextSectionProps = {
  imageSrc: string;
  imageAlt: string;
  title: ReactNode;
  paragraphs: ReactNode[];
  ctaText: string;
  ctaHref: string;
};

export type PageBannerProps = {
  title: ReactNode;
  description?: ReactNode;
  // Leave out for a text-only banner on the brand colour.
  imageSrc?: string;
  imageAlt?: string;
};
