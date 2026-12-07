import PageShell from "@/src/components/layout/PageShell";

export default function WithoutHeaderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageShell showHeader={false}>{children}</PageShell>;
}
