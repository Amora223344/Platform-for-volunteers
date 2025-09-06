import React from "react";
import { Navbar, Container, Nav, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function MyNavbar() {
  return (
    <Navbar bg="success" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        <Navbar.Brand as={NavLink} to="/">منصة المتطوعين</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>الرئيسية</Nav.Link>
            <Nav.Link as={NavLink} to="/opportunities">الفرص التطوعية</Nav.Link>
            <Nav.Link as={NavLink} to="/dashboard">لوحة المتطوع</Nav.Link>
            <Nav.Link as={NavLink} to="/org-dashboard">لوحة المؤسسات</Nav.Link>
            <Nav.Link as={NavLink} to="/login">تسجيل الدخول</Nav.Link>
            <Nav.Link as={NavLink} to="/register">إنشاء حساب</Nav.Link>
            <Nav.Link as={NavLink} to="/blog">المدونة</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
