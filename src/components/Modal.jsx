import { useState } from "react"

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className={isOpen ? "modal-open" : "modal-closed"}>
      {!isOpen && <button onClick={() => setIsOpen(true)}>Show modal</button>}
      {isOpen && (
        <dialog open={isOpen} className="modal">
          <h2>Modal Title</h2>
          <p>
            One morning, when Gregor Samsa woke from troubled dreams, he found
            himself transformed in his bed into a horrible vermin. He lay on his
            armour-like back, and if he lifted his head a little he could see
            his brown belly, slightly domed and divided by arches into stiff
            sections.
          </p>
          <button onClick={() => setIsOpen(false)}>Close</button>
        </dialog>
      )}
    </div>
  )
}
