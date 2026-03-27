import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faListCheck } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router'
import { faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faFacebook,faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <>
 <Container fluid className='bg-primary'> 
      <div className='row p-5 mt-md-5 ' >
   <div className="col-md-4 ">

            <h4 className='mb-3'><FontAwesomeIcon icon={faListCheck} className='me-2 text-dark' /> Task Manager</h4>
            <p style={{ textAlign: 'justify' }} className='mt-3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi corporis laudantium non officia voluptatem porro quia a modi veniam dicta maxime quasi sint, reiciendis et possimus cum expedita recusandae in.</p>
          </div>
          <div className="col-md-1"></div>
          <div className="col-md-2">
            <h4 >Links</h4>
            <Link style={{ color: 'black' }} className='mt-3' to={'/'}><p>Home</p></Link>
            <Link style={{ color: 'black' }} to={'/completed'}><p>Completed</p></Link>
            <Link style={{ color: 'black' }} to={'/pending'}>  <p>Pending</p></Link>
          </div>
          <div className="col-md-2">
            <h4>Guides</h4>
            <p className='mt-3'>React</p>
            <p>React bootstrap</p>
            <p>Bootswatch</p>
          </div>
          <div className="col-md-3">
            <h3>Contacts</h3>
            <div className='d-flex mt-3'>
              <input type="text" placeholder='Email-id' className='form-control' />
              <button className='btn btn-warning ms-3'>subscribe</button>
            </div>
            <div className='d-flex justify-content-between mt-4'>
              <FontAwesomeIcon icon={faInstagram} size='2xl' />
              <FontAwesomeIcon icon={faFacebook} size='2xl' />
              <FontAwesomeIcon icon={faTwitter} size='2xl' />
              <FontAwesomeIcon icon={faLinkedin} size='2xl' />
            </div>
          </div>
    
       
  

      </div>
   </Container>


    </>
  )
}

export default Footer