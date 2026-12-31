import { useRef } from 'react'
import './figure.css'

export default function Figure({ src, caption, showCaption = true }: { src: string, caption: string, showCaption?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <figure className="figure">
    <button className="chart" onClick={() => dialog.current?.showModal()} aria-label={caption + ' 확대'}>
      <img src={src} alt="" />
      <span aria-hidden="true">⤢</span>
    </button>
    {showCaption && <figcaption>{caption}</figcaption>}
    <dialog ref={dialog} aria-label={caption} onClick={e => {
      if (e.target === dialog.current) dialog.current.close()
    }}>
      <button autoFocus aria-label="닫기" onClick={() => dialog.current?.close()}>×</button>
      <div tabIndex={0}><img src={src} alt={caption} /></div>
    </dialog>
  </figure>
}
