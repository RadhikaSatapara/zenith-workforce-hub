import { Outlet } from "react-router-dom";
import SidebarLinks from "../components/sidebar/SidebarLinks";
import Profile from "../components/sidebar/profile";
import { Sidebar, SidebarBody } from "../components/ui/sidebar";

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* SIDEBAR */}
      {/* <Sidebar>
        <SidebarBody className="justify-between">
          <SidebarLinks />
          <Profile />
        </SidebarBody>
      </Sidebar>

      {/* PAGE CONTENT */}
      {/* <div className="flex-1 p-6">
        <Outlet />
      </div> */}
      <Sidebar className="w-64 h-full bg-white shadow-md">
        <SidebarBody className="h-full flex flex-col justify-between">
          <SidebarLinks />
          <Profile />
        </SidebarBody>
      </Sidebar>

      {/* PAGE CONTENT */}
      <div className="flex-1 p-6 min-h-0 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
