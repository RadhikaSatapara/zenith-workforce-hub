import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { useSidebar } from "../../context/SidebarContext";

const SidebarItems = ({ link, className, ...props }) => {
  const { open, animate } = useSidebar();

  return (
    <a
      href={link.href}
      className={cn(
        "flex items-center text-neutral-700 dark:text-neutral-200 justify-start gap-2 group/sidebar py-2",
        className,
      )}
      {...props}
    >
      {link.icon}

      <motion.span
        animate={{
          opacity: open ? 1 : 0,
          width: open ? "auto" : 0,
        }}
        className="text-white text-sm overflow-hidden whitespace-nowrap transition-all duration-200"
      >
        {link.label}
      </motion.span>
    </a>
  );
};

export default SidebarItems;
