"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { NavigationItem } from "./navigation.data";

type Props = {
  item: NavigationItem;
};

export default function NavItem({ item }: Props) {
  const t = useTranslations("Header.Navigation");
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  const active =
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href ||
        pathname.startsWith(`${item.href}/`) ||
        item.children?.some((child) => {
          const childPath = child.href.split("#")[0];

          return pathname === childPath || pathname.startsWith(`${childPath}/`);
        });

  function closeDropdown() {
    setIsOpen(false);
  }

  return (
    <li
      className="relative flex flex-1 border-r border-white/15 last:border-r-0"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={closeDropdown}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          closeDropdown();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeDropdown();
        }
      }}
    >
      <Link
        href={item.href}
        onClick={closeDropdown}
        aria-current={pathname === item.href ? "page" : undefined}
        aria-expanded={item.children ? isOpen : undefined}
        className={cn(
          "flex min-h-12 w-full items-center justify-center gap-1 px-2 py-3",
          "text-center text-[14px] font-bold text-white",
          "hover:bg-accent",
          (active || isOpen) && "bg-accent",
        )}
      >
        {t(item.label)}

        {item.children && (
          <ChevronDown
            className="size-3 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        )}
      </Link>

      {item.children && isOpen && (
        <ul className="absolute top-full left-0 z-50 min-w-[220px] border border-border-secondary bg-white">
          {item.children.map((child) => (
            <li
              key={child.href}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={child.href}
                onClick={closeDropdown}
                className="block px-4 py-2.5 text-[13px] text-foreground hover:bg-secondary-bg hover:text-accent hover:underline"
              >
                {t(child.label)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
