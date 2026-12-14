import React from "react"
import { Row, Col, Container } from "react-bootstrap"
import Layout from "src/components/Layout"
import Seo from "src/components/Seo"
import { LINCEO_BIRTHDAY } from "src/data/siteData"

const HomePage: React.FC = () => {
  const sep = new Date(LINCEO_BIRTHDAY).getTime()
  const today = Date.now()
  const offset = today - sep
  const diffDay = Math.floor(offset / (1000 * 60 * 60 * 24))
  const diffWeek = Math.floor(offset / (1000 * 60 * 60 * 24 * 7))
  const diffYear = Math.floor(offset / (1000 * 60 * 60 * 24 * 365.25))

  return (
    <Layout pageInfo={{ pageName: "index" }}>
      <Seo title="Home" keywords={["Linceo", "Young"]} />
      <Container className="">
        <Row>
          <Col>
            <p>This is a very nice website for Linceo!</p>
            <ul>
              <li>Linceo is {diffYear} years old!</li>
              <li>Linceo is {diffWeek} weeks old!</li>
              <li>Linceo is {diffDay} days old!</li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Layout>
  )
}

export default HomePage
