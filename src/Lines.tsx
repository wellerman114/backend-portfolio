/** One item reads as plain text; several become a list. */
export default function Lines({ items }: { items: readonly string[] }) {
  return items.length === 1 ? <>{items[0]}</> : <ul className="lines">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
