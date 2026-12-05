import {
  Archive,
  ClipboardCheck,
  FileText,
  FolderKanban,
  FolderTree,
  History,
  KeyRound,
  LayoutDashboard,
  type LucideIcon,
  BarChart3,
  Building2,
  ScanLine,
  Settings,
  Trash2,
  Upload,
  Users,
} from "lucide-react";

export type ModuleStatus = "available" | "planned";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
  /** Implementation phase in the GEDI roadmap. */
  phase: number;
  status: ModuleStatus;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

// Single source of truth for the sidebar, breadcrumbs, page headers and the
// "Coming soon" screens. Update `status` when a module becomes available.
export const navigation: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Summary of your organisation's documents and activity.",
        phase: 13,
        status: "available",
      },
    ],
  },
  {
    label: "Documents",
    items: [
      {
        title: "Documents",
        href: "/documents",
        icon: FileText,
        description: "Search, filter, preview and download documents.",
        phase: 6,
        status: "planned",
      },
      {
        title: "Upload document",
        href: "/upload",
        icon: Upload,
        description: "Upload files with their metadata to secure storage.",
        phase: 5,
        status: "planned",
      },
      {
        title: "Scan documents",
        href: "/scan",
        icon: ScanLine,
        description: "Digitise paper documents and extract their text (OCR).",
        phase: 9,
        status: "planned",
      },
      {
        title: "Collections",
        href: "/collections",
        icon: FolderKanban,
        description: "Group documents into dossiers and track completeness.",
        phase: 11,
        status: "planned",
      },
      {
        title: "Physical archives",
        href: "/archives",
        icon: Archive,
        description: "Buildings, rooms, shelves, boxes and QR codes.",
        phase: 10,
        status: "planned",
      },
      {
        title: "Trash",
        href: "/trash",
        icon: Trash2,
        description: "Restore deleted documents or dispose of them permanently.",
        phase: 7,
        status: "planned",
      },
    ],
  },
  {
    label: "Governance",
    items: [
      {
        title: "Access requests",
        href: "/access-requests",
        icon: KeyRound,
        description: "Request, approve or reject access to documents.",
        phase: 12,
        status: "planned",
      },
      {
        title: "Retention",
        href: "/retention",
        icon: ClipboardCheck,
        description: "Retention policies, review dates and legal holds.",
        phase: 12,
        status: "planned",
      },
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
        description: "Inventory, activity and storage reports with exports.",
        phase: 13,
        status: "planned",
      },
      {
        title: "Activity logs",
        href: "/activity",
        icon: History,
        description: "Audit trail of every important action.",
        phase: 8,
        status: "planned",
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        title: "Categories",
        href: "/categories",
        icon: FolderTree,
        description: "Categories, subcategories, document types and metadata rules.",
        phase: 4,
        status: "planned",
      },
      {
        title: "Departments",
        href: "/departments",
        icon: Building2,
        description: "Departments, managers and employees.",
        phase: 4,
        status: "planned",
      },
      {
        title: "Users and roles",
        href: "/users",
        icon: Users,
        description: "Invite members, assign roles and permissions.",
        phase: 4,
        status: "planned",
      },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        description: "Your profile and organisation settings.",
        phase: 1,
        status: "available",
      },
    ],
  },
];

export const navItems: NavItem[] = navigation.flatMap((group) => group.items);

export function findNavItem(pathname: string): NavItem | undefined {
  return navItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}

export function getNavItem(href: string): NavItem {
  const item = navItems.find((entry) => entry.href === href);
  if (!item) throw new Error(`Unknown navigation item: ${href}`);
  return item;
}
