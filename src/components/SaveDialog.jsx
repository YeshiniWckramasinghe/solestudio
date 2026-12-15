import { useEffect, useRef, useState } from 'react'

export default function SaveDialog({ defaultName, onSave, onCancel }) {
  const [name, setName] = useState(defaultName)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.select()
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (n) onSave(n)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onCancel}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-sm p-6"
      >
        <h2 className="text-lg font-light mb-1">Save design</h2>
        <p className="text-xs text-neutral-500 mb-5">Give your design a name.</p>
        <input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          className="w-full px-3 py-2 border border-neutral-300 text-sm mb-5"
        />
        <div className="flex gap-3 justify-end">
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm">
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="px-5 py-2 text-sm bg-black text-white disabled:opacity-40"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  )
}