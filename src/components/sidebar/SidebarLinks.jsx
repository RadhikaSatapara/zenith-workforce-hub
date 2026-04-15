import React from "react";
import SidebarItems from "./sidebarItems";
import { links } from "../../data/sidebarLinks"; 

const SidebarLinks = () => {
  return (
    <div className="flex flex-col gap-3 pt-25">
      {links.map((link, i) => (
        <SidebarItems key={i} link={link} />
      ))}
    </div>
  );
};

export default SidebarLinks;