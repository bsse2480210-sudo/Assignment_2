import { NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";


function AppNavbar() {
  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      data-bs-theme="dark"
      className="app-navbar sticky-top"
    >
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="app-brand">
           MY APP
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto gap-2 py-2 py-lg-0">
            <Nav.Link as={NavLink} to="/" end className="nav-btn">
              Products
            </Nav.Link>
            <Nav.Link as={NavLink} to="/users" className="nav-btn">
              Users
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;