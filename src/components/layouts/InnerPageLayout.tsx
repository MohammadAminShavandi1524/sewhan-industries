import type { ReactNode } from "react";

import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";

import PageSidebar, { type SidebarItem } from "./PageSidebar";

type Props = {
  children: ReactNode;
  breadcrumbs: BreadcrumbItem[];
  sidebarTitle?: string;
  sidebarItems?: SidebarItem[];
};

export default function InnerPageLayout({
  children,
  breadcrumbs,
  sidebarTitle,
  sidebarItems,
}: Props) {
  return (
    <div className="bg-background">
      <Breadcrumb items={breadcrumbs} />

      <div className="site-container flex flex-col gap-7 py-8 lg:flex-row lg:items-start lg:gap-10 lg:py-10">
        {sidebarTitle && sidebarItems?.length ? (
          <PageSidebar title={sidebarTitle} items={sidebarItems} />
        ) : null}

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
