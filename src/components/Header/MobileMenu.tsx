"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, Plus, Minus } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { navigation } from "./navigation.data";

export default function MobileMenu() {
  const t = useTranslations("Header.Navigation");
  const menuT = useTranslations("Header.MobileMenu");

  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  function closeMenu() {
    setIsOpen(false);
    setExpanded(null);
  }

  return (
    <div className="lg:hidden">
      <div className="bg-primary">
        <div className="site-container flex min-h-11 items-center justify-between">
          <span className="font-english text-sm font-bold text-white">
            SEWHAN
          </span>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? menuT("close") : menuT("open")}
            className="p-2 text-white"
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="border-b border-border">
          <ul>
            {navigation.map((item) => (
              <li
                key={item.label}
                className="border-b border-border last:border-b-0"
              >
                <div className="flex items-center justify-between bg-secondary-bg">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex-1 px-5 py-3 font-bold text-primary"
                  >
                    {t(item.label)}
                  </Link>

                  {item.children && (
                    <button
                      type="button"
                      aria-expanded={expanded === item.label}
                      aria-label={
                        expanded === item.label
                          ? menuT("collapse")
                          : menuT("expand")
                      }
                      onClick={() =>
                        setExpanded(expanded === item.label ? null : item.label)
                      }
                      className="border-l border-border p-3 text-primary"
                    >
                      {expanded === item.label ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </button>
                  )}
                </div>

                {item.children && expanded === item.label && (
                  <ul className="bg-white">
                    {item.children.map((child) => (
                      <li key={child.href} className="border-t border-border">
                        <Link
                          href={child.href}
                          onClick={closeMenu}
                          className="block px-8 py-3 text-[13px] hover:text-accent"
                        >
                          {t(child.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
