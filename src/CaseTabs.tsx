type Props = { label: string, cases: readonly { tab: string }[], index: number, select: (index: number) => void }

/** Text tabs shared by every list of cases, matching the Engineering page. */
export default function CaseTabs({ label, cases, index, select }: Props) {
  return <div className="switcher cases" role="group" aria-label={label}>
    {cases.map(({ tab }, i) => <button key={tab} aria-pressed={index === i} onClick={() => select(i)}>{tab}</button>)}
  </div>
}
