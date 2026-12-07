import { PageBannerProps } from "@/src/types/ui";
import { cn } from "@/src/lib/cn";

// First section of a page. The header sits transparent on top of it,
// so use it only on pages in the (with-header) route group.
export default function PageBanner({
  title,
  description,
  imageSrc,
  imageAlt = "",
}: PageBannerProps) {
  return (
    <section
      data-page-banner
      className="relative overflow-hidden bg-brand"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          className="block h-[480px] w-full object-cover min-[841px]:h-auto"
        />
      ) : null}

      <div
        className={cn(
          "flex flex-col justify-center",
          imageSrc ? "absolute inset-0" : "min-h-[320px] pt-[90px]",
        )}
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 text-white max-[600px]:text-center sm:px-6 lg:px-8 xl:px-0">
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
