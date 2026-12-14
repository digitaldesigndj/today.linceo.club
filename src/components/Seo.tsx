import { useEffect } from "react"
import { SITE_METADATA } from "src/data/siteData"

interface SeoProps {
  description?: string
  keywords?: string[]
  title: string
}

function Seo({ description = "", keywords = [], title }: SeoProps) {
  const metaDescription = description || SITE_METADATA.description

  useEffect(() => {
    document.title = `${title} | ${SITE_METADATA.title}`

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement("meta")
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute("content", content)
    }

    setMeta("name", "description", metaDescription)
    setMeta("property", "og:title", title)
    setMeta("property", "og:description", metaDescription)
    if (keywords.length > 0) {
      setMeta("name", "keywords", keywords.join(", "))
    }
  }, [title, metaDescription, keywords])

  return null
}

export default Seo
