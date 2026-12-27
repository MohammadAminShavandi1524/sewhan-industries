import NavItem from "./NavItem";
import { navigation } from "./navigation.data";

export default function Nav() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden border-b-2 border-accent bg-primary lg:block"
    >
      <ul className="site-container flex">
        {navigation.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </ul>
    </nav>
  );
}
