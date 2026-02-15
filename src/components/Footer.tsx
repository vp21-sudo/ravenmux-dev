import { SocialLink, ExternalLink } from "ravenmux/react";

const linkClassName = "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors bg-transparent border-0 p-0 min-w-0";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-10 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>RavenMux</span>
            <span aria-hidden>·</span>
            <span>One-Stop Social Share SDK</span>
          </div>
          <nav
            className="flex items-center gap-6"
            aria-label="Footer links"
          >
            <SocialLink
              provider="github"
              username="vp21-sudo/ravenmux"
              variant="button"
              label="GitHub"
              className={linkClassName}
            />
            <SocialLink
              provider="npm"
              username="ravenmux"
              variant="button"
              label="npm"
              className={linkClassName}
            />
            <ExternalLink
              href="https://github.com/vp21-sudo/ravenmux/blob/main/LICENSE"
              variant="button"
              label="MIT License"
              className={linkClassName}
            />
          </nav>
        </div>
        <p className="mt-4 text-center sm:text-left text-xs text-muted-foreground">
          © {currentYear} RavenMux. MIT License.
        </p>
      </div>
    </footer>
  );
}
