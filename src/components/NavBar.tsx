import React, { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Navbar, Nav, Container } from "react-bootstrap"
import { CMS_PAGES } from "src/data/siteData"

export interface PageInfo {
  pageName?: string
  slug?: string
}

interface CustomNavbarProps {
  pageInfo?: PageInfo
}

const CustomNavbar: React.FC<CustomNavbarProps> = ({ pageInfo }) => {
  const [expanded, setExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [])

  return (
    <Navbar
      className="fixed-bottom"
      variant="dark"
      expand="lg"
      id="site-navbar"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="link-no-style"
          onClick={() => {
            setExpanded(false)
            setDropdownOpen(false)
          }}
        >
          Linceo Today{" "}
          <span role="img" aria-label="sun">
            ☀️
          </span>
        </Navbar.Brand>
        <button
          aria-controls="basic-navbar-nav"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={expanded}
          className={`navbar-toggler${expanded ? "" : " collapsed"}`}
          onClick={() => setExpanded(prev => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className={`navbar-collapse collapse${expanded ? " show" : ""}`}
          id="basic-navbar-nav"
        >
          <Nav className="" activeKey={pageInfo?.pageName}>
            <Nav.Link
              as={Link}
              to="/gallery"
              eventKey="gallery"
              className="link-no-style"
              onClick={() => {
                setExpanded(false)
                setDropdownOpen(false)
              }}
            >
              Gallery
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/live-gallery"
              eventKey="live-gallery"
              className="link-no-style"
              onClick={() => {
                setExpanded(false)
                setDropdownOpen(false)
              }}
            >
              Live Gallery
            </Nav.Link>
          </Nav>
          <div
            ref={dropdownRef}
            className={`dropup nav-item dropdown${dropdownOpen ? " show" : ""}`}
          >
            <a
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
              id="nav-dropdown"
              href="#pages"
              className="dropdown-toggle nav-link"
              role="button"
              onClick={e => {
                e.preventDefault()
                setDropdownOpen(prev => !prev)
              }}
            >
              Pages
            </a>
            <div
              aria-labelledby="nav-dropdown"
              className={`dropdown-menu${dropdownOpen ? " show" : ""}`}
            >
              {CMS_PAGES.map(page => (
                <Link
                  key={page.slug}
                  to={`/${page.slug}`}
                  className={`dropdown-item${
                    pageInfo?.slug === page.slug ? " active" : ""
                  }`}
                  onClick={() => {
                    setDropdownOpen(false)
                    setExpanded(false)
                  }}
                >
                  {page.title}
                </Link>
              ))}
              <div className="dropdown-divider" role="separator" />
            </div>
          </div>
        </div>
      </Container>
    </Navbar>
  )
}

export default CustomNavbar
