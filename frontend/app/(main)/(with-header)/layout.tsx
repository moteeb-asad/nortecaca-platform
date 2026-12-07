import PageShell from "@/src/components/layout/PageShell";

export default function WithHeaderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageShell>{children}</PageShell>;
}
