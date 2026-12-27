import FooterMain from "./FooterMain";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="border-t-4 border-accent bg-footer-bg text-footer-foreground">
      <FooterMain />

      <FooterBottom />
    </footer>
  );
}
