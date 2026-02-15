import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  { to: "/", label: "Intro" },
  { to: "/installation", label: "Installation" },
  { to: "/components", label: "Components" },
  { to: "/examples", label: "Examples" },
  { to: "/blocks", label: "Blocks" },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="border-b border-sidebar-border">
        <NavLink
          to="/"
          className="flex h-14 items-center gap-2 px-4 ps-0 justify-start text-sidebar-foreground hover:opacity-90 transition-opacity"
          aria-label="RavenMux home"
        >
          <img
            src="/ravenmux-full.png"
            alt="RavenMux — Social Share SDK"
            className="h-14 rounded-xl w-fit object-contain object-center group-data-[collapsible=icon]:hidden"
          />
        </NavLink>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton
                    render={
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        className="w-full"
                      />
                    }
                    isActive={
                      item.to === "/"
                        ? location.pathname === "/"
                        : location.pathname.startsWith(item.to)
                    }
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
