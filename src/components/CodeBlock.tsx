import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyIcon, CheckIcon, SquareTerminal, Code } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  variant?: "default" | "terminal";
  className?: string;
}

export function CodeBlock({
  code,
  language,
  variant = "default",
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const showTerminalIcon = variant === "terminal";

  const headerBar = (
    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border bg-muted/50">
      <div className="flex items-center gap-2">
        {showTerminalIcon ? (
          <SquareTerminal
            className="size-4 text-muted-foreground shrink-0"
            aria-hidden
          />
        ) : (
          <Code className="size-4 text-muted-foreground shrink-0" aria-hidden />
        )}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-background/80 border border-border transition-colors"
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <CheckIcon className="size-4 text-emerald-500" />
        ) : (
          <CopyIcon className="size-4" />
        )}
      </button>
    </div>
  );

  return (
    <div className={cn("rounded-lg overflow-hidden border border-border", className)}>
      {headerBar}
      <pre
        className={cn(
          "p-4 text-sm overflow-x-auto bg-muted rounded-b-lg",
        )}
      >
        <code className={language ? `language-${language}` : ""}>{code}</code>
      </pre>
    </div>
  );
}
