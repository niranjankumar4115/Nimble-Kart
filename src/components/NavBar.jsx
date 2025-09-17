import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../auth-context';
import { LinkContainer } from 'react-router-bootstrap';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  // Use user profile image or fallback avatar URL
  const profileImage =
    user?.profileImage ||
    'https://cdn-icons-png.flaticon.com/512/149/149071.png'; // default avatar image URL

  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="text-white">Nimble Kart</Navbar.Brand>
        </LinkContainer>
        <Form className="d-flex ms-3" onSubmit={handleSearchSubmit}>
          <Form.Control
            type="search"
            placeholder="Search products"
            className="me-2"
            aria-label="Search products"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="warning" type="submit">
            Search
          </Button>
        </Form>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {user ? (
              <>
                <NavDropdown
                  title={
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        src={profileImage}
                        alt="Profile"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          marginRight: 8,
                          objectFit: 'cover',
                        }}
                      />
                      <span className="text-white">Hi, {user.email}</span>
                    </span>
                  }
                  id="user-panel-dropdown"
                  align="end"
                  menuVariant="dark"
                >
                  <LinkContainer to="/dashboard">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>
               

                  <LinkContainer to="/checkout">
                    <NavDropdown.Item>Checkout</NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/cart">
                    <NavDropdown.Item>Cart</NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logout} style={{ cursor: 'pointer' }}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <LinkContainer to="/login">
                  <Nav.Link className="text-white">Login</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/register">
                  <Nav.Link className="text-white">Register</Nav.Link>
                </LinkContainer>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
