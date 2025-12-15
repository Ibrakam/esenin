import { useCallback, useEffect, useMemo, useState } from 'react'

type SetStateAction<T> = T | ((prev: T) => T)

export function useLocalStorageState<T>(key: string, getDefault: () => T): [T, (next: SetStateAction<T>) => void] {
  const defaultValue = useMemo(() => getDefault(), [getDefault])

  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) return defaultValue
      return JSON.parse(raw) as T
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore quota / privacy mode
    }
  }, [key, value])

  const set = useCallback((next: SetStateAction<T>) => {
    setValue((prev) => (typeof next === 'function' ? (next as (p: T) => T)(prev) : next))
  }, [])

  return [value, set]
}


