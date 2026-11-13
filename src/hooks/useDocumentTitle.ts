import { useEffect } from "react"

/** Set document.title while mounted; null leaves it alone (e.g. until text loads). */
export default function useDocumentTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}
