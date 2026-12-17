import { useEffect, useState } from 'react'

export default function useActiveSection(sectionIds) {
  const [activeSectionId, setActiveSectionId] = useState('')
  const idsKey = sectionIds.join(',')

  useEffect(() => {
    if (!idsKey) {
      setActiveSectionId('')
      return undefined
    }

    const ids = idsKey.split(',')
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSectionId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -45% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [idsKey])

  return activeSectionId
}
