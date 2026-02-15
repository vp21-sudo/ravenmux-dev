import { useState, useEffect, createContext, useContext } from "react";
import { RavenMuxProvider, SocialLink, ShareButton, Share, useShare, LinkButton } from "ravenmux/react";
import { Example } from "@/components/example";
import { CodeBlock } from "@/components/CodeBlock";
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
const shareDemoText = "Check this out!";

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
      className="flex flex-col items-center gap-2 rounded-lg p-3 outline-none hover:bg-muted focus:bg-muted transition-colors min-w-0"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted/80 text-foreground">
        <Share.Icon className="size-6 shrink-0" />
      </span>
      <span className="text-xs text-muted-foreground text-center leading-tight wrap-break-word">
        <Share.Label />
      </span>
    </button>
  );
}

function ShareModalContent() {
  return (
    <div className="grid grid-cols-2 gap-3 py-4 sm:grid-cols-4">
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

export function ExamplesPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold tracking-tight mb-6">
        Examples
      </h1>
      <p className="text-muted-foreground mb-8">
        Real-world usage patterns for RavenMux. Each example is live—try the buttons—with copyable code below.
      </p>

      {/* 1. Footer-style icon grid */}
      <section id="footer-icons" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Footer-style icon grid</h2>
        <p className="mb-4">
          Social profile links as a compact icon row. Use <code>variant="icon"</code> and Tailwind for colors and spacing.
        </p>
        <Example title="Live demo">
          <RavenMuxProvider theme="dark">
            <div className="flex gap-3 rounded-xl bg-zinc-900 p-4 w-fit">
              <SocialLink
                provider="x"
                username={PROFILE.x}
                variant="icon"
                className="text-white hover:opacity-90 transition-opacity"
              />
              <SocialLink
                provider="github"
                username={PROFILE.github}
                variant="icon"
                className="text-white hover:opacity-90 transition-opacity"
              />
              <SocialLink
                provider="linkedin"
                username={PROFILE.linkedin}
                variant="icon"
                className="text-white hover:opacity-90 transition-opacity"
              />
              <SocialLink
                provider="instagram"
                username={PROFILE.instagram}
                variant="icon"
                className="text-white hover:opacity-90 transition-opacity"
              />
            </div>
          </RavenMuxProvider>
        </Example>
        <CodeBlock
          code={`<RavenMuxProvider theme="dark">
  <nav className="flex gap-3 rounded-xl bg-zinc-900 p-4 w-fit" aria-label="Social links">
    <SocialLink provider="x" username={PROFILE.x} variant="icon" className="text-white hover:opacity-80" />
    <SocialLink provider="github" username={PROFILE.github} variant="icon" className="text-white hover:opacity-80" />
    <SocialLink provider="linkedin" username={PROFILE.linkedin} variant="icon" className="text-white hover:opacity-80" />
    <SocialLink provider="instagram" username={PROFILE.instagram} variant="icon" className="text-white hover:opacity-80" />
  </nav>
</RavenMuxProvider>`}
          className="mt-4"
        />
      </section>

      {/* 2. Brand-colored icons */}
      <section id="brand-colors" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Brand-colored icons</h2>
        <p className="mb-4">
          Apply Tailwind classes so each platform has its own color. Your classes override default theme styles.
        </p>
        <Example title="Live demo">
          <nav className="flex flex-wrap gap-3" aria-label="Social links">
            <SocialLink
              provider="x"
              username={PROFILE.x}
              variant="icon"
              className="w-11 h-11 flex items-center justify-center bg-black text-white rounded-full hover:opacity-90 transition-opacity"
            />
            <SocialLink
              provider="github"
              username={PROFILE.github}
              variant="icon"
              className="w-11 h-11 flex items-center justify-center bg-zinc-800 text-white rounded-full hover:opacity-90 transition-opacity"
            />
            <SocialLink
              provider="linkedin"
              username={PROFILE.linkedin}
              variant="icon"
              className="w-11 h-11 flex items-center justify-center bg-[#0a66c2] text-white rounded-full hover:opacity-90 transition-opacity"
            />
            <SocialLink
              provider="instagram"
              username={PROFILE.instagram}
              variant="icon"
              className="w-11 h-11 flex items-center justify-center bg-linear-to-br from-purple-500 via-pink-500 to-orange-400 text-white rounded-full hover:opacity-95 transition-opacity"
            />
          </nav>
        </Example>
        <CodeBlock
          code={`<SocialLink provider="x" username={PROFILE.x} variant="icon"
  className="w-11 h-11 flex items-center justify-center bg-black text-white rounded-full hover:bg-zinc-800 transition-colors" />
<SocialLink provider="linkedin" username={PROFILE.linkedin} variant="icon"
  className="w-11 h-11 flex items-center justify-center bg-[#0a66c2] text-white rounded-full hover:bg-[#004182] transition-colors" />
// ... same pattern for github, instagram`}
          className="mt-4"
        />
      </section>

      {/* 3. Share buttons */}
      <section id="share-buttons" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Share buttons</h2>
        <p className="mb-4">
          Supported providers: <code>x</code>, <code>linkedin</code>, <code>whatsapp</code>, <code>email</code>, <code>pinterest</code>, <code>facebook</code>, <code>copy</code>. Use <code>ShareButton</code> with <code>url</code> and optional <code>text</code>.
        </p>
        <Example title="Live demo">
          <div className="flex flex-wrap items-center gap-4">
            <ShareButton
              provider="x"
              url={shareDemoUrl}
              text="Check this out!"
              variant="icon"
              className="w-10 h-10 flex items-center justify-center bg-zinc-800 text-white rounded-full hover:opacity-90 transition-opacity"
            />
            <ShareButton
              provider="linkedin"
              url={shareDemoUrl}
              variant="button"
              label="Share on LinkedIn"
              className="inline-flex items-center gap-2 bg-[#0a66c2] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
            />
            <ShareButton
              provider="copy"
              url={shareDemoUrl}
              variant="button"
              label="Copy link"
              className="inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-600 px-4 py-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors text-sm"
            />
          </div>
        </Example>
        <CodeBlock
          code={`<ShareButton provider="x" url={shareDemoUrl} text="Check this out!"
  variant="icon" className="w-10 h-10 ... rounded-full" />
<ShareButton provider="linkedin" url={shareDemoUrl}
  variant="button" label="Share on LinkedIn" className="..." />
<ShareButton provider="copy" url={shareDemoUrl}
  variant="button" label="Copy link" className="..." />`}
          className="mt-4"
        />
      </section>

      {/* 3b. Share modal (desktop) + bottom drawer (mobile) */}
      <section id="share-modal" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Share modal & drawer</h2>
        <p className="mb-4">
          A share trigger (Lucide Share icon) that opens a <strong>centered modal</strong> on desktop and a <strong>bottom drawer</strong> on mobile, with all providers (Email, Pinterest, Facebook, X, LinkedIn, WhatsApp, Copy Link).
        </p>
        <Example title="Live demo">
          <ShareModalOrDrawer />
        </Example>
        <CodeBlock
          code={`const isMobile = useMediaQuery('(max-width: 768px)');
const [open, setOpen] = useState(false);

// Mobile: bottom sheet
<Sheet open={open} onOpenChange={setOpen}>
  <SheetContent side="bottom">
    <SheetHeader><SheetTitle>Share</SheetTitle></SheetHeader>
    {providers.map((id) => (
      <Share key={id} provider={id} url={url} text={text}>
        <ShareModalItem />
      </Share>
    ))}
  </SheetContent>
</Sheet>

// Desktop: centered modal (e.g. AlertDialog)
<AlertDialog open={open} onOpenChange={setOpen}>
  <AlertDialogContent>
    <AlertDialogHeader><AlertDialogTitle>Share</AlertDialogTitle></AlertDialogHeader>
    {providers.map((id) => (
      <Share key={id} provider={id} url={url} text={text}>
        <ShareModalItem />
      </Share>
    ))}
  </AlertDialogContent>
</AlertDialog>

<button onClick={() => setOpen(true)} aria-label="Share">
  <Share className="size-5" />
</button>`}
          className="mt-4"
        />
      </section>

      {/* 4. Compound components – custom layout */}
      <section id="compound-components" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Compound components (full control)</h2>
        <p className="mb-4">
          Use <code>LinkButton.Root</code>, <code>LinkButton.Button</code>, <code>LinkButton.Icon</code>, and <code>LinkButton.Label</code> for custom layout and copy.
        </p>
        <Example title="Live demo">
          <div className="flex flex-col gap-3">
            <LinkButton.Root provider="x" username={PROFILE.x}>
              <LinkButton.Button className="flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity w-fit text-sm font-medium">
                <LinkButton.Icon className="w-5 h-5 shrink-0" />
                <LinkButton.Label>Follow on X</LinkButton.Label>
              </LinkButton.Button>
            </LinkButton.Root>
            <LinkButton.Root provider="github" username={PROFILE.github}>
              <LinkButton.Button className="flex items-center gap-3 border-2 border-zinc-700 text-zinc-700 dark:border-zinc-400 dark:text-zinc-300 px-5 py-2.5 rounded-lg hover:bg-zinc-700/10 dark:hover:bg-zinc-400/10 transition-colors w-fit text-sm font-medium">
                <LinkButton.Icon className="w-5 h-5 shrink-0" />
                <LinkButton.Label>View GitHub</LinkButton.Label>
              </LinkButton.Button>
            </LinkButton.Root>
            <LinkButton.Root provider="linkedin" username={PROFILE.linkedin}>
              <LinkButton.Button className="flex items-center gap-3 bg-[#0a66c2] text-white px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity w-fit text-sm font-medium">
                <LinkButton.Icon className="w-5 h-5 shrink-0" />
                <LinkButton.Label>Connect on LinkedIn</LinkButton.Label>
              </LinkButton.Button>
            </LinkButton.Root>
          </div>
        </Example>
        <CodeBlock
          code={`<LinkButton.Root provider="x" username={PROFILE.x}>
  <LinkButton.Button className="flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-full ...">
    <LinkButton.Icon className="w-5 h-5 shrink-0" />
    <LinkButton.Label>Follow on X</LinkButton.Label>
  </LinkButton.Button>
</LinkButton.Root>`}
          className="mt-4"
        />
      </section>

      {/* 5. Icon sizes */}
      <section id="icon-sizes" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Icon sizes</h2>
        <p className="mb-4">
          Control size with Tailwind (<code>w-* h-*</code> or <code>flex</code> + <code>items-center justify-center</code>). Default theme size is 28px; override per button as needed.
        </p>
        <Example title="Live demo">
          <div className="flex items-end gap-4">
            <SocialLink
              provider="x"
              username={PROFILE.x}
              variant="icon"
              className="w-8 h-8 flex items-center justify-center bg-zinc-200 dark:bg-zinc-700 rounded hover:opacity-80 transition-opacity"
            />
            <span className="text-xs text-muted-foreground">32px</span>
            <SocialLink
              provider="x"
              username={PROFILE.x}
              variant="icon"
              className="w-10 h-10 flex items-center justify-center bg-zinc-200 dark:bg-zinc-700 rounded hover:opacity-80 transition-opacity"
            />
            <span className="text-xs text-muted-foreground">40px</span>
            <SocialLink
              provider="x"
              username={PROFILE.x}
              variant="icon"
              className="w-12 h-12 flex items-center justify-center bg-zinc-200 dark:bg-zinc-700 rounded-full hover:opacity-80 transition-opacity"
            />
            <span className="text-xs text-muted-foreground">48px</span>
          </div>
        </Example>
        <CodeBlock
          code={`<SocialLink provider="x" username={PROFILE.x} variant="icon"
  className="w-8 h-8 flex items-center justify-center ... rounded" />
<SocialLink provider="x" username={PROFILE.x} variant="icon"
  className="w-12 h-12 flex items-center justify-center ... rounded-full" />`}
          className="mt-4"
        />
      </section>

      {/* 6. Global theme (RavenMuxProvider) */}
      <section id="global-theme" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Global theme with RavenMuxProvider</h2>
        <p className="mb-4">
          Wrap your app (or a section) in <code>RavenMuxProvider</code> to set a default theme and optional <code>className</code> for all RavenMux buttons.
        </p>
        <Example title="Live demo (dark theme + rounded-lg on all)">
          <RavenMuxProvider theme="dark" className="rounded-lg">
            <div className="flex gap-3 rounded-xl p-4 w-fit">
              <SocialLink provider="x" username={PROFILE.x} variant="icon" />
              <SocialLink provider="github" username={PROFILE.github} variant="icon" />
              <ShareButton provider="x" url={shareDemoUrl} variant="icon" />
            </div>
          </RavenMuxProvider>
        </Example>
        <CodeBlock
          code={`<RavenMuxProvider theme="dark" className="rounded-lg">
  <SocialLink provider="x" username={PROFILE.x} variant="icon" />
  <ShareButton provider="x" url={shareDemoUrl} variant="icon" />
</RavenMuxProvider>`}
          className="mt-4"
        />
      </section>
    </article>
  );
}
