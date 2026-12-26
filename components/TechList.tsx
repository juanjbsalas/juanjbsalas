export default function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-camo-900/75">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
