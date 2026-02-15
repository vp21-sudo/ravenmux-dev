import { Example } from "@/components/example";

interface ExampleDemoProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function ExampleDemo({ title, children, className }: ExampleDemoProps) {
  return (
    <Example title={title} className={className}>
      {children}
    </Example>
  );
}
