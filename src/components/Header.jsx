import React, { useContext } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import { tokenAuthenticationContext } from '../context/ContextAPI';


function Header() {
      const {setAutherized}=useContext(tokenAuthenticationContext)
  
const navigate=useNavigate()
  const handleLogout=()=>{
    sessionStorage.clear()
    navigate('/login')
    setAutherized(false)
  }
  return (
  <Navbar expand="lg" className="bg-primary">
        <Container>
          <Navbar.Brand><Link to={'/'} className='text-light fw-bold text-decoration-none' style={{fontFamily:'Dancing Script'}}><h3><i className="fa-brands fa-docker text-warning me-3"></i>Project Fair</h3></Link></Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {/* <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#link">Link</Nav.Link> */}
              <button  onClick={handleLogout}  className='btn btn-danger'>LOGOUT</button>
             
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar> 
  )
}

export default Header