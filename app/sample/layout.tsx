import Selector from "@/components/Selector"
export default function SectionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return <>
  <Selector/>
  {children}
  </>;
}