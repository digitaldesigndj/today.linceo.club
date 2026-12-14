import React, { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { Row, Container } from "react-bootstrap"
import * as LivePhotosKit from "livephotoskit"
import Layout from "src/components/Layout"
import Seo from "src/components/Seo"
import { LIVE_PHOTO_NAMES } from "src/data/siteData"

interface LivePhotoProps {
  name: string
  className?: string
}

const LivePhoto: React.FC<LivePhotoProps> = ({ name, className }) => {
  const livePhotoRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!livePhotoRef.current) return
    new LivePhotosKit.Player(livePhotoRef.current, {
      photoSrc: `/livephotos/${name}.jpg`,
      videoSrc: `/livephotos/${name}_720p.mov`,
    })
  }, [name])

  return <div className={className} ref={livePhotoRef} />
}

const LiveGalleryPage: React.FC = () => {
  return (
    <Layout pageInfo={{ pageName: "live-gallery", slug: "live-gallery" }}>
      <Seo title="Gallery" />
      <h1>Live Gallery</h1>
      <Container className="">
        <Row>
          {LIVE_PHOTO_NAMES.map(name => (
            <LivePhoto
              key={name}
              name={name}
              className="grid-item live-photo col"
            />
          ))}
        </Row>
      </Container>
      <Link to="/">Go back to the homepage</Link>
    </Layout>
  )
}

export default LiveGalleryPage
