import SidebarItems from "./sidebarItems";

export default function Profile() {
  return (
    <div className="border-t pt-4">
      <SidebarItems
        link={{
          label: "Radhika Satapara",
          href: "#",
          icon: (
            <img
              src="https://ui-avatars.com/api/?name=Radhika"
              className="h-7 w-7 shrink-0 rounded-full"
              alt="Avatar"
            />
          ),
        }}
      />
    </div>
  );
}