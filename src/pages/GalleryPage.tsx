import React, { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import Masonry from "masonry-layout"
import Layout from "src/components/Layout"
import Seo from "src/components/Seo"

const SHOWCASE_IDS = new Set([10, 12, 18, 26, 35, 38, 41, 45, 48, 53])
const INITIAL_LANDSCAPE_IDS = new Set([7, 19])

const imageModules = import.meta.glob<string>(
  "../images/LinceoSelect/*.jpg",
  {
    eager: true,
    import: "default",
  }
)

interface GalleryImage {
  imageNumber: number
  src: string
  name: string
}

const GalleryPage: React.FC = () => {
  const gridRef = useRef<HTMLDivElement | null>(null)
  const masonryRef = useRef<Masonry | null>(null)
  const [landscapeIds, setLandscapeIds] = useState<Set<number>>(
    () => new Set(INITIAL_LANDSCAPE_IDS)
  )

  const images = useMemo<GalleryImage[]>(() => {
    return Object.entries(imageModules)
      .map(([filePath, src]) => {
        const match = filePath.match(/Linceo-Select-(\d+)\.jpg$/i)
        const imageNumber = match ? parseInt(match[1], 10) : 0
        return {
          imageNumber,
          src,
          name: `Linceo-Select-${String(imageNumber).padStart(2, "0")}`,
        }
      })
      .sort((a, b) => a.imageNumber - b.imageNumber)
  }, [])

  useEffect(() => {
    if (!gridRef.current) return
    const instance = new Masonry(gridRef.current, {
      transitionDuration: 0,
      columnWidth: ".grid-sizer",
      itemSelector: ".grid-item",
    })
    masonryRef.current = instance
    return () => {
      instance.destroy()
      masonryRef.current = null
    }
  }, [images])

  useEffect(() => {
    masonryRef.current?.layout()
  }, [landscapeIds])

  const handleImageLoad = (
    imageNumber: number,
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const img = e.currentTarget
    if (img.naturalWidth > img.naturalHeight && !landscapeIds.has(imageNumber)) {
      setLandscapeIds(prev => {
        const next = new Set(prev)
        next.add(imageNumber)
        return next
      })
    } else {
      masonryRef.current?.layout()
    }
  }

  return (
    <Layout pageInfo={{ pageName: "gallery", slug: "gallery" }}>
      <Seo title="Gallery" />
      <h1>Gallery</h1>
      <div ref={gridRef}>
        <div className="grid-sizer" />
        {images.map(image => {
          let className = "grid-item"
          if (landscapeIds.has(image.imageNumber)) {
            className = "grid-item grid-item--landscape"
          } else if (SHOWCASE_IDS.has(image.imageNumber)) {
            className = "grid-item grid-item--width2"
          }
          return (
            <div className={className} key={image.imageNumber}>
              <img
                src={image.src}
                alt={image.name}
                loading="lazy"
                onLoad={e => handleImageLoad(image.imageNumber, e)}
              />
            </div>
          )
        })}
      </div>
      <Link to="/">Go back to the homepage</Link>
    </Layout>
  )
}

export default GalleryPage
