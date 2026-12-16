import { useCallback, useState } from 'react'

const KEY = 'solestudio-designs'

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `d-${Date.now()}-${Math.random().toString(16).slice(2)}`

export default function useDesigns() {
  const [designs, setDesigns] = useState(read)

  // write wenawanam withari state eka update wenawa (storage full nam false)
  const persist = useCallback((next) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
      setDesigns(next)
      return true
    } catch {
      return false
    }
  }, [])

  const getDesign = useCallback((id) => read().find((d) => d.id === id) ?? null, [])

  const addDesign = useCallback(
    (data) => {
      const now = Date.now()
      const design = { id: newId(), createdAt: now, updatedAt: now, ...data }
      return persist([design, ...read()]) ? design : null
    },
    [persist]
  )

  const updateDesign = useCallback(
    (id, patch) =>
      persist(
        read().map((d) => (d.id === id ? { ...d, ...patch, updatedAt: Date.now() } : d))
      ),
    [persist]
  )

  const renameDesign = useCallback(
    (id, name) => updateDesign(id, { name }),
    [updateDesign]
  )

  const removeDesign = useCallback(
    (id) => persist(read().filter((d) => d.id !== id)),
    [persist]
  )

  return { designs, getDesign, addDesign, updateDesign, renameDesign, removeDesign }
}