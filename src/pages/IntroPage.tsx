import { Link } from "react-router-dom";
import { CodeBlock } from "@/components/CodeBlock";

export function IntroPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1 className="sr-only">RavenMux</h1>
      <div className="mb-8 flex flex-col items-start gap-4">
        <img
          src="/ravenmux-full.png"
          alt="RavenMux — Social Share SDK"
          className="h-40 w-auto rounded-xl object-contain object-left"
        />
      </div>
      <p className="text-lg text-muted-foreground mb-8">
        One-Stop Social Share SDK with compound components. Headless core with optional React UI layer.
      </p>

      <h2 className="text-xl font-semibold mt-10 mb-4">What is RavenMux?</h2>
      <p>
        RavenMux helps you add social sharing and profile links to your React apps. It provides:
      </p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Headless core</strong> — Use <code>share()</code> and <code>getProfileUrl()</code> for programmatic URL generation without React</li>
        <li><strong>Optional React UI</strong> — Pre-built components: SocialLink, ShareButton, Share, LinkButton</li>
        <li><strong>Compound components</strong> — Compose your own layouts with Share.Root/Button/Icon/Label and LinkButton.Root/Button/Icon/Label</li>
        <li><strong>Tailwind-friendly</strong> — className takes precedence; style with Tailwind or theme tokens</li>
      </ul>

      <h2 className="text-xl font-semibold mt-10 mb-4">Architecture</h2>
      <p>
        RavenMux uses a two-layer architecture:
      </p>
      <div className="my-4 p-4 rounded-lg bg-muted/50 border border-border font-mono text-sm">
        <pre className="m-0">{`┌─────────────────────────────────────┐
│  UI Layer (Optional)                │
│  - React compound components        │
│  - Theme tokens                     │
│  - Inline SVG icons                 │
├─────────────────────────────────────┤
│  Core Layer (Headless)              │
│  - share() function                 │
│  - getProfileUrl()                  │
│  - Provider registry                │
└─────────────────────────────────────┘`}</pre>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">Supported Providers</h2>
      <div className="grid sm:grid-cols-2 gap-4 my-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Share</h3>
          <p className="text-sm">X (Twitter), LinkedIn, WhatsApp, Email, Pinterest, Facebook, Copy Link</p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Profile Links</h3>
          <p className="text-sm">X, LinkedIn, GitHub, Instagram, Facebook, YouTube, WhatsApp</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">Quick Preview</h2>
      <CodeBlock
        code={`import { RavenMuxProvider, SocialLink, ShareButton } from "ravenmux/react";

function App() {
  return (
    <RavenMuxProvider theme="dark">
      <ShareButton provider="x" url={SHARE_DEMO_URL} variant="icon" />
      <SocialLink provider="github" username={PROFILE.github} variant="icon" />
    </RavenMuxProvider>
  );
}`}
      />

      <p className="mt-6">
        <Link to="/installation" className="text-primary font-medium hover:underline">
          Get started with installation →
        </Link>
      </p>
    </article>
  );
}
