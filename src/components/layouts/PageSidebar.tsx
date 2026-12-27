import { Link } from "@/i18n/navigation";

export type SidebarItem = {
  label: string;
  href: string;
};

type Props = {
  title: string;
  items: SidebarItem[];
};

export default function PageSidebar({ title, items }: Props) {
  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:w-[220px] lg:self-start">
      <nav aria-label={title}>
        <div className="border-b-2 border-accent bg-primary px-4 py-4">
          <p className="text-[19px] font-bold text-white">{title}</p>
        </div>

        <ul className="border-x border-b border-border">
          {items.map((item) => (
            <li
              key={item.href}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={item.href}
                className="flex items-center justify-between gap-2 bg-background px-4 py-3 text-[14px] text-foreground hover:bg-secondary-bg hover:text-accent"
              >
                {item.label}

                <span aria-hidden="true" className="text-metallic">
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
