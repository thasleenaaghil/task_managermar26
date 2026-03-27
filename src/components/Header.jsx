import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
    <Navbar expand="lg" className="bg-primary ">
      <Container>
        <Link to={'/'} style={{textDecoration:'none'}}>
          <Navbar.Brand >
             <FontAwesomeIcon icon={faListCheck} className='me-2' />{' '}
             <b> Task Manager</b>
            </Navbar.Brand>
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link to={'/completed'} style={{textDecoration:'none'}}><Nav.Link href='#link'>Completed</Nav.Link></Link>
           <Link to={'/pending'} style={{textDecoration:'none'}}> <Nav.Link href="#link">Pending</Nav.Link></Link>
          
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
    
    
    </>
  )
}

export default Header