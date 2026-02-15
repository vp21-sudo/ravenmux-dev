import { SocialLink } from "ravenmux/react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/ModeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-4">
      <SidebarTrigger />
      <div className="flex-1" />
      <SocialLink
        provider="github"
        username="vp21-sudo/ravenmux"
        variant="icon"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors bg-transparent border-0 p-0 min-w-0"
      />
      <ModeToggle />
    </header>
  );
}
