import { PageBannerProps } from "@/src/types/ui";

// First section of a page. The header sits transparent on top of it,
// so use it only on pages in the (with-header) route group.
// Every banner has the same height, with or without an image.
export default function PageBanner({
  title,
  description,
  imageSrc,
  imageAlt = "",
}: PageBannerProps) {
  return (
    <section
      data-page-banner
      className="relative h-[422px] overflow-hidden bg-brand lg:h-[500px]"
    >
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt={imageAlt}
            fetchPriority="high"
            className="block h-full w-full object-cover object-center"
          />
          {/* Dark layer so the white text stays readable on any image. */}
          <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
        </>
      ) : null}

      <div className="absolute inset-0 flex flex-col justify-center">
        <div className="animate-fade-in motion-reduce:animate-none mx-auto w-full max-w-[1320px] px-4 text-white max-[600px]:text-center sm:px-6 lg:px-8 xl:px-0">
          <h1 className="max-w-[400px] text-[32px] font-semibold leading-[39px] max-[600px]:mx-auto sm:text-[48px] sm:leading-[55px] lg:text-[64px] lg:leading-[70px]">
            {title}
          </h1>
          {description ? (
            <p className="mt-2 max-w-[500px] max-[600px]:mx-auto">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
