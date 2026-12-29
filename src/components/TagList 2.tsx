interface TagListProps {
  items: readonly string[];
  label: string;
}

export function TagList({ items, label }: TagListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-2 gap-y-1.5 text-xs leading-6 text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}<span className="ml-2 text-primary" aria-hidden="true">/</span></li>
      ))}
    </ul>
  );
}
