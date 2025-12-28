import React from 'react';
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import first from '../assets/g_banner_post01.jpg';
import second from '../assets/g_banner_post02.jpg';
import third from '../assets/g_popular_post02.jpg';
import forth from '../assets/mario-1558012_1000.jpg'
import fifth from '../assets/4563668-bestpcgames2025.jpg'
import sixth from '../assets/civilization_6_2.jpg'


//Finally my hero section is completed now
function HeroSection() {
  return (
    <>
      <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2">
        <div className="">
          <Carousel>
            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]" src={first} alt="First slide" />
              <Carousel.Caption>
                <Button variant="primary">ACTION</Button>
                <h3>Grand Theft Auto: Vice City</h3>

              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]" src={second} alt="Second slide" />
              <Carousel.Caption>
                
                <Button variant="light">RPG</Button>
                <h3>Need for Speed: Most Wanted</h3>

              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]" src={third} alt="Third slide" />
              <Carousel.Caption>
                <Button variant="success" className='tw-text-white px-4 py-2 rounded' >PRICING</Button>
                <h3>GTA V (Grand Theft Auto V)</h3>

              </Carousel.Caption>
            </Carousel.Item>

          </Carousel>

        </div>

        <div className=" responsive-5">
          <Carousel>
            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]" src={forth} alt="First slide" />
              <Carousel.Caption>
                <Button variant="danger">RACING</Button>
                <h3>Super Mario</h3>

              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]" src={fifth} alt="Second slide" />
              <Carousel.Caption>
                <Button variant="warning">FIGHTER</Button>
                <h3>The Last of Us</h3>

              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img className="d-block w-100 tw-h-[400px]  " src={sixth} alt="Third slide" />
              <Carousel.Caption>
                <Button variant="success">ACTION</Button>
                <h3>Clash of Clans</h3>

              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
