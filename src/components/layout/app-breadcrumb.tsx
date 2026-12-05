"use client";

import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { findNavItem, navigation } from "@/config/navigation";

export function AppBreadcrumb() {
  const pathname = usePathname();
  const item = findNavItem(pathname);
  const group = navigation.find((g) => g.items.some((i) => i === item));

  if (!item) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {group && (
          <>
            <BreadcrumbItem className="hidden sm:inline-flex">
              {group.label}
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden sm:inline-flex" />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbPage className="font-medium">{item.title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
