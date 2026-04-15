import { IconBrandGoogle, IconBrandGithub, IconBrandWindows  } from "@tabler/icons-react";
import {
    IconUser,
    IconSettings,
    IconBrandTabler,
    IconUserBolt,
    IconArrowLeft,
    IconBellPlus,
    IconMessageReport,
    IconLayoutDashboard,
    IconLogout2,
  } from "@tabler/icons-react";
  
export const links = [
    {
      label: "Dashboard",
      href: "#",
      icon: (
        <IconLayoutDashboard
          stroke={2}
          className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200"
        />
      ),
    },
    {
      label: "Users",
      href: "#",
      icon: (
        <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Reports",
      href: "#",
      icon: (
        <IconMessageReport
          stroke={2}
          className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200"
        />
      ),
    },
    {
      label: "Notifications",
      href: "#",
      icon: (
        <IconBellPlus
          className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200"
          stroke={2}
        />
      ),
    },
    {
      label: "Settings",
      href: "#",
      icon: (
        <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Logout",
      href: "#",
      icon: (
        <IconLogout2 className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ];


export const socialIcons = [
  { Icon: IconBrandGoogle, label: "Google" },
  { Icon: IconBrandGithub, label: "GitHub" },
  { Icon: IconBrandWindows , label: "Microsoft" },
];