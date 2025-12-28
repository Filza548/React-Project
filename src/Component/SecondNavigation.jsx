import React from 'react';
import '../index.css';  // Correct relative path
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { TfiEmail } from "react-icons/tfi";
import { FaRegCircleUser } from "react-icons/fa6";

//Finally mera Second Navigation is completed
function NavbarComponent() {
  return (
    <>
      <div className="background-clr tw-grid tw-grid-cols-2 tw-py-2.5 ">

        <div className='tw-col-span-1'>
          <Navbar expand="lg" >
            <Container>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">

                  <NavDropdown title="Home" id="basic-nav-dropdown" className='edit tw-mx-2'>
                    <NavDropdown.Item href="#action/3.1" >Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="About" id="basic-nav-dropdown" className='edit tw-mx-2'>
                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="Category" id="basic-nav-dropdown" className='edit tw-mx-2'>
                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="Features" id="basic-nav-dropdown" className='edit tw-mx-2'>
                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                  </NavDropdown>

                 
                  <Link to='' className='outline tw-mt-3.5 responsive-2' >

                    <span className='tw-text-1xl tw-mx-3 ' ><TfiEmail /></span>
                    <span className='tw-mr-8 tw-text-1xl ' >Contact</span>
                    <span className='tw-text-1xl tw-mx-3 ' ><FaRegCircleUser /></span>
                    <span className='tw-mr-8 tw-text-1xl ' >Sign In</span>



                  </Link>

                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </div>

        <Container>
          <div className='tw-col-span-1 tw-flex tw-flex-row-reverse '>

            <Link to='' className='outline tw-mt-3.5 responsive-3' >

              <span className='tw-text-1xl tw-mx-3 ' ><TfiEmail /></span>
              <span className='tw-mr-8 tw-text-1xl ' >Contact</span>
              <span className='tw-text-1xl tw-mx-3 ' ><FaRegCircleUser /></span>
              <span className='tw-mr-8 tw-text-1xl ' >Sign In</span>



            </Link>


          </div>
        </Container>
      </div>



    </>
  );
}

export default NavbarComponent;
