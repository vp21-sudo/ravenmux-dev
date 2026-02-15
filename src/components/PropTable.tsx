interface PropRow {
  name: string;
  type: string;
  description: string;
}

interface PropTableProps {
  rows: PropRow[];
  className?: string;
}

export function PropTable({ rows, className }: PropTableProps) {
  return (
    <table
      className={`w-full text-sm border-collapse ${className ?? ""}`}
    >
      <thead>
        <tr className="border-b border-border">
          <th className="text-left py-2 pr-4 font-medium">Prop</th>
          <th className="text-left py-2 pr-4 font-medium">Type</th>
          <th className="text-left py-2 font-medium">Description</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="border-b border-border">
            <td className="py-2 pr-4 font-mono text-primary">{row.name}</td>
            <td className="py-2 pr-4">
              <code className="text-xs">{row.type}</code>
            </td>
            <td className="py-2 text-muted-foreground">{row.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
