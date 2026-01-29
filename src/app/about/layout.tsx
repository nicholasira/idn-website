import FooterBlue from "@/components/layout/footer-blue";
import NavbarLight from "@/components/layout/navbar-light";

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavbarLight />
      <main>{children}</main>
      <FooterBlue />
    </>
  );
}
