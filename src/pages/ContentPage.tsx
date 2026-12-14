import React from "react"
import { useParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import Layout from "src/components/Layout"
import Seo from "src/components/Seo"
import { CMS_PAGES } from "src/data/siteData"
import NotFoundPage from "src/pages/NotFoundPage"

const ContentPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const page = CMS_PAGES.find(p => p.slug === slug)

  if (!page) {
    return <NotFoundPage />
  }

  return (
    <Layout pageInfo={{ pageName: page.slug, slug: page.slug }}>
      <Seo title={page.title} keywords={["linceo", "react", "bootstrap"]} />
      <h1>{page.title}</h1>
      <ReactMarkdown>{page.markdown}</ReactMarkdown>
    </Layout>
  )
}

export default ContentPage
