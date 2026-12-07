import Footer from "@/src/components/layout/footer/Footer";
import Header from "@/src/components/layout/header/Header";

type PageShellProps = {
  // false: no header, for pages that don't need one.
  showHeader?: boolean;
  children: React.ReactNode;
};

// The `group/shell` class lets the header and main react to a page banner
// (an element with data-page-banner) anywhere inside this wrapper.
export default function PageShell({
  showHeader = true,
  children,
}: PageShellProps) {
  return (
    <div className="group/shell relative flex flex-1 flex-col">
      {showHeader ? <Header /> : null}
      {/* The header is fixed, so push the content below it. A banner sits under the transparent header instead. */}
      <main
        className={
          showHeader
            ? "bg-[var(--background)] pt-[80px] group-has-[[data-page-banner]]/shell:pt-0"
            : "bg-[var(--background)]"
        }
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
