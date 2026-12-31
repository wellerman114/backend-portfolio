import { ToolIcon, type ToolName } from './App'

export type Step = { step: string, by: string, icons?: ToolName[], text: string, model?: boolean }

export default function FlowGraph({ icon, name, note, steps, loop }: {
  icon: ToolName, name: string, note: string, steps: Step[], loop: string
}) {
  return <div className="flow-graph">
    <p className="flow-title"><ToolIcon name={icon} /><strong>{name}</strong>{note}</p>
    <ol>
      {steps.map(({ step, by, icons, text, model }) => <li key={step} className={model ? 'model' : undefined}>
        <span className="flow-icon">{icons ? icons.map(icon => <ToolIcon key={icon} name={icon} />) : <i aria-hidden="true">{'</>'}</i>}</span>
        <strong>{step}</strong>
        <em>{by}</em>
        <small>{text}</small>
        <b>{model ? 'MODEL' : 'CODE'}</b>
      </li>)}
    </ol>
    <p className="flow-loop"><span aria-hidden="true">↺</span>{loop}</p>
  </div>
}
