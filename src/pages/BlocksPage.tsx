import { useState, useEffect, createContext, useContext } from "react";
import {
  RavenMuxProvider,
  SocialLink,
  ShareButton,
  Share,
  useShare,
  LinkButton,
} from "ravenmux/react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Share as ShareIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PROFILE, SHARE_DEMO_URL } from "@/lib/profile";

const SHARE_PROVIDERS = [
  "email",
  "pinterest",
  "facebook",
  "x",
  "linkedin",
  "whatsapp",
  "copy",
] as const;

const shareDemoUrl = SHARE_DEMO_URL;
const shareDemoText = "Check out this product!";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    setMatches(m.matches);
    const handler = () => setMatches(m.matches);
    m.addEventListener("change", handler);
    return () => m.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

const ShareModalCloseContext = createContext<(() => void) | null>(null);

function ShareModalItem() {
  const { openShare } = useShare();
  const close = useContext(ShareModalCloseContext);
  return (
    <button
      type="button"
      onClick={() => {
        openShare("_blank");
        close?.();
      }}
      className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm outline-none hover:bg-muted focus:bg-muted"
    >
      <Share.Icon className="size-4 shrink-0" />
      <Share.Label />
    </button>
  );
}

function ShareModalContent() {
  return (
    <div className="grid gap-0.5 py-2">
      {SHARE_PROVIDERS.map((provider) => (
        <Share
          key={provider}
          provider={provider}
          url={shareDemoUrl}
          text={shareDemoText}
        >
          <ShareModalItem />
        </Share>
      ))}
    </div>
  );
}

function ShareModalOrDrawer() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [open, setOpen] = useState(false);

  const triggerClassName =
    "inline-flex items-center justify-center size-10 rounded-md border border-border bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors";

  const close = () => setOpen(false);

  if (isMobile) {
    return (
      <ShareModalCloseContext.Provider value={close}>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className={triggerClassName}
            aria-label="Share"
          >
            <ShareIcon className="size-5" />
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-xl">
            <SheetHeader>
              <SheetTitle>Share</SheetTitle>
            </SheetHeader>
            <ShareModalContent />
          </SheetContent>
        </Sheet>
      </ShareModalCloseContext.Provider>
    );
  }

  return (
    <ShareModalCloseContext.Provider value={close}>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger
          className={triggerClassName}
          aria-label="Share"
        >
          <ShareIcon className="size-5" />
        </AlertDialogTrigger>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Share</AlertDialogTitle>
          </AlertDialogHeader>
          <ShareModalContent />
        </AlertDialogContent>
      </AlertDialog>
    </ShareModalCloseContext.Provider>
  );
}

function BlockCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div
        className={cn(
          "rounded-xl border border-border bg-background overflow-hidden",
          className
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function BlocksPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Blocks</h1>
      <p className="text-muted-foreground mb-12">
        Fully built examples—no code, just previews. Interactive block
        showcases for RavenMux.
      </p>

      <div className="space-y-12">
        {/* 1. Product page with share */}
        <BlockCard title="Product page with share">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="aspect-square w-full sm:w-48 rounded-lg bg-muted/60 flex items-center justify-center text-muted-foreground text-sm">
                Product image
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-lg font-semibold">Wireless Headphones</h3>
                <p className="text-muted-foreground text-sm">
                  Premium noise-cancelling wireless headphones with 30h battery.
                </p>
                <p className="text-xl font-bold">$149</p>
                <div className="flex items-center gap-2 pt-2">
                  <ShareModalOrDrawer />
                  <span className="text-sm text-muted-foreground">
                    Share this product
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BlockCard>

        {/* 2. Footer */}
        <BlockCard title="Footer with links">
          <RavenMuxProvider theme="dark">
            <footer className="bg-zinc-900 text-zinc-300 px-6 py-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  <a
                    href="#"
                    className="text-sm hover:text-white transition-colors"
                  >
                    About
                  </a>
                  <a
                    href="#"
                    className="text-sm hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                  <a
                    href="#"
                    className="text-sm hover:text-white transition-colors"
                  >
                    Privacy
                  </a>
                  <a
                    href="#"
                    className="text-sm hover:text-white transition-colors"
                  >
                    Terms
                  </a>
                </div>
                <nav
                  className="flex gap-3"
                  aria-label="Social links"
                >
                  <SocialLink
                    provider="x"
                    username={PROFILE.x}
                    variant="icon"
                    className="text-white hover:opacity-90 transition-opacity size-9"
                  />
                  <SocialLink
                    provider="github"
                    username={PROFILE.x}
                    variant="icon"
                    className="text-white hover:opacity-90 transition-opacity size-9"
                  />
                  <SocialLink
                    provider="linkedin"
                    username={PROFILE.x}
                    variant="icon"
                    className="text-white hover:opacity-90 transition-opacity size-9"
                  />
                  <SocialLink
                    provider="instagram"
                    username={PROFILE.x}
                    variant="icon"
                    className="text-white hover:opacity-90 transition-opacity size-9"
                  />
                </nav>
              </div>
              <p className="mt-6 text-xs text-zinc-500">
                © 2025 Vishwa Prasad. All rights reserved.
              </p>
            </footer>
          </RavenMuxProvider>
        </BlockCard>

        {/* 3. Author card */}
        <BlockCard title="Author card">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="size-14 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-sm shrink-0">
                VP
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold">Vishwa Prasad L</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Software engineer with a focus on application development and
                  well-structured architectures.
                </p>
                <nav
                  className="flex gap-2"
                  aria-label="Social links"
                >
                  <SocialLink
                    provider="x"
                    username={PROFILE.x}
                    variant="icon"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  />
                  <SocialLink
                    provider="github"
                    username={PROFILE.x}
                    variant="icon"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  />
                  <SocialLink
                    provider="linkedin"
                    username={PROFILE.x}
                    variant="icon"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  />
                </nav>
              </div>
            </div>
          </div>
        </BlockCard>

        {/* 4. Blog share bar */}
        <BlockCard title="Blog share bar">
          <div className="p-6">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">
                How to Build Accessible Web Components
              </h3>
              <p className="text-sm text-muted-foreground">
                A guide to creating inclusive, reusable UI patterns. Published
                Feb 2025.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs text-muted-foreground mr-1">
                  Share:
                </span>
                <ShareButton
                  provider="x"
                  url={shareDemoUrl}
                  text="How to Build Accessible Web Components"
                  variant="icon"
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-zinc-800 text-white hover:opacity-90 transition-opacity"
                />
                <ShareButton
                  provider="linkedin"
                  url={shareDemoUrl}
                  text="How to Build Accessible Web Components"
                  variant="icon"
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-[#0a66c2] text-white hover:opacity-90 transition-opacity"
                />
                <ShareButton
                  provider="copy"
                  url={shareDemoUrl}
                  variant="button"
                  label="Copy link"
                  className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors"
                />
              </div>
            </div>
          </div>
        </BlockCard>

        {/* 5. Profile header */}
        <BlockCard title="Profile header">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="size-20 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-lg shrink-0">
                VP
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-semibold">Vishwa Prasad L</h3>
                <p className="text-muted-foreground text-sm">
                  Software engineer · Portfolio: portfolio.ankvidhi.in
                </p>
                <div className="flex flex-wrap gap-2">
                  <LinkButton.Root provider="x" username={PROFILE.x}>
                    <LinkButton.Button className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                      <LinkButton.Icon className="size-4 shrink-0" />
                      <LinkButton.Label>X.com</LinkButton.Label>
                    </LinkButton.Button>
                  </LinkButton.Root>
                  <LinkButton.Root provider="github" username={PROFILE.github}>
                    <LinkButton.Button className="inline-flex items-center gap-2 border border-border px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                      <LinkButton.Icon className="size-4 shrink-0" />
                      <LinkButton.Label>GitHub</LinkButton.Label>
                    </LinkButton.Button>
                  </LinkButton.Root>
                  <LinkButton.Root provider="linkedin" username={PROFILE.linkedin}>
                    <LinkButton.Button className="inline-flex items-center gap-2 bg-[#0a66c2] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                      <LinkButton.Icon className="size-4 shrink-0" />
                      <LinkButton.Label>LinkedIn</LinkButton.Label>
                    </LinkButton.Button>
                  </LinkButton.Root>
                </div>
              </div>
            </div>
          </div>
        </BlockCard>

        {/* 6. Newsletter/CTA */}
        <BlockCard title="Newsletter / CTA">
          <RavenMuxProvider theme="dark">
            <div className="bg-zinc-900 text-white px-6 py-10 rounded-b-xl">
              <div className="max-w-md">
                <h3 className="text-lg font-semibold mb-2">
                  Get the latest updates
                </h3>
                <p className="text-zinc-400 text-sm mb-4">
                  Subscribe to our newsletter or share with your network.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <ShareButton
                    provider="x"
                    url={shareDemoUrl}
                    text="Check out my portfolio!"
                    variant="button"
                    label="Share on X"
                    className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity border border-zinc-600"
                  />
                  <ShareButton
                    provider="linkedin"
                    url={shareDemoUrl}
                    text="Check out my portfolio!"
                    variant="button"
                    label="Share on LinkedIn"
                    className="inline-flex items-center gap-2 bg-[#0a66c2] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                  />
                  <div className="flex gap-2 ml-2 sm:ml-0">
                    <SocialLink
                      provider="x"
                      username={PROFILE.x}
                      variant="icon"
                      className="text-white hover:opacity-90 transition-opacity size-8"
                    />
                    <SocialLink
                      provider="github"
                      username={PROFILE.x}
                      variant="icon"
                      className="text-white hover:opacity-90 transition-opacity size-8"
                    />
                  </div>
                </div>
              </div>
            </div>
          </RavenMuxProvider>
        </BlockCard>
      </div>
    </article>
  );
}
