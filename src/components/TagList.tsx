interface TagListProps {
  items: readonly string[];
  label: string;
}

export function TagList({ items, label }: TagListProps) {
  return (
    <ul aria-label={label} className="tag-list">
      {items.map((item) => <li key={item} className="tag">{item}</li>)}
    </ul>
  );
}
