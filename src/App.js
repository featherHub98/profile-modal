import logo from './logo.svg';
import './App.css';
import LoginPage from './components/LoginPage/LoginPage';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ProfilePage from './components/ProfilePage/ProfilePage';
import ContactUsPage from './components/ContactUsPage/ContactUsPage';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header>
          <Navbar expand="lg" className="navbar-custom" fixed="top">
            <Container>
              <Navbar.Brand as={Link} to="/" className="brand-logo">
                <img 
                  src={logo} 
                  alt="Logo" 
                  width="30" 
                  height="30" 
                  className="d-inline-block align-top me-2"
                />
                MyApp
              </Navbar.Brand>
              
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                  <Nav.Link as={Link} to="/" className="nav-link-custom">
                    Login
                  </Nav.Link>
                  <Nav.Link as={Link} to="/ProfilePage" className="nav-link-custom">
                    Profile
                  </Nav.Link>
                  <Nav.Link as={Link} to="/ContactUsPage" className="nav-link-custom">
                    Contact Us
                  </Nav.Link>
                </Nav>
                
                <Nav>
                  <NavDropdown 
                    title={
                      <span className="dropdown-title">
                        <i className="bi bi-person-circle me-1"></i>
                        Account
                      </span>
                    } 
                    id="basic-nav-dropdown"
                    align="end"
                  >
                    <NavDropdown.Item as={Link} to="/ProfilePage">
                      <i className="bi bi-person me-2"></i>
                      My Profile
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/">
                      <i className="bi bi-gear me-2"></i>
                      Settings
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item as={Link} to="/">
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
          
          {/* Add padding to account for fixed navbar */}
          <div className="content-wrapper">
            <Routes>
              <Route path='/' element={<LoginPage/>} />
              <Route path='/ProfilePage' element={<ProfilePage/>} />
              <Route path='/ContactUsPage' element={<ContactUsPage/>} />
            </Routes>
          </div>
        </header>
      </div>
    </BrowserRouter>
  );
}

export default App;