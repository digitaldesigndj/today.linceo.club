import React from "react"
import { Link } from "react-router-dom"
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap"
import { CMS_PAGES } from "src/data/siteData"

export interface PageInfo {
  pageName?: string
  slug?: string
}

interface CustomNavbarProps {
  pageInfo?: PageInfo
}

const CustomNavbar: React.FC<CustomNavbarProps> = ({ pageInfo }) => {
  return (
    <Navbar
      className="fixed-bottom"
      variant="dark"
      expand="lg"
      id="site-navbar"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="link-no-style">
          Linceo Today{" "}
          <span role="img" aria-label="sun">
            ☀️
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="" activeKey={pageInfo?.pageName}>
            <Nav.Link
              as={Link}
              to="/gallery"
              eventKey="gallery"
              className="link-no-style"
            >
              Gallery
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/live-gallery"
              eventKey="live-gallery"
              className="link-no-style"
            >
              Live Gallery
            </Nav.Link>
          </Nav>
          <NavDropdown title="Pages" id="nav-dropdown" className="dropup">
            {CMS_PAGES.map(page => (
              <NavDropdown.Item
                as={Link}
                to={`/${page.slug}`}
                eventKey={page.slug}
                key={page.slug}
              >
                {page.title}
              </NavDropdown.Item>
            ))}
            <NavDropdown.Divider />
          </NavDropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default CustomNavbar
