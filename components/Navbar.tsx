// "use client";

import Link from "next/link";
import { ModeToggle } from "./ModeToggle";
import UserAvatar from "./UserMenu";
import { SidebarTrigger } from "./ui/sidebar";

const Navbar = () => {
  //   const { toggleSidebar } = useSidebar();

  return (
    <nav className="p-4 flex items-center justify-between border-b">
      {/* LEFT */}
      <SidebarTrigger />
      {/*
      <Button variant="outline" size="sm" onClick={toggleSidebar}>
        Toggle Sidebar
      </Button>
      */}
      {/* Right */}
      <div className="flex items-center gap-4">
        <Link href="/">Dashboard</Link>
        <ModeToggle />
        <UserAvatar />
      </div>
    </nav>
  );
};

export default Navbar;
