import React from "react"
import { Container, Row, Col } from "react-bootstrap"
import NavBar, { PageInfo } from "./NavBar"

interface LayoutProps {
  children: React.ReactNode
  pageInfo?: PageInfo
}

const Layout: React.FC<LayoutProps> = ({ children, pageInfo }) => (
  <>
    <Container fluid className="px-0 main">
      <Row noGutters>
        <Col>
          <Container className="mt-5">
            <main>{children}</main>
          </Container>
        </Col>
      </Row>
    </Container>
    <NavBar pageInfo={pageInfo} />
    <Container fluid className="px-0">
      <Row noGutters>
        <Col className="footer-col">
          <footer>
            <p>
              <small>
                © {new Date().getFullYear()}, Developed by Taylor{" "}
                <a href="https://github.com/digitaldesigndj/linceo.today">
                  source code
                </a>
              </small>
            </p>
          </footer>
        </Col>
      </Row>
    </Container>
  </>
)

export default Layout
