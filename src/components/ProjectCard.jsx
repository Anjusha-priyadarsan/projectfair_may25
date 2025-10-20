import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Link } from 'react-router-dom';
import SERVER_URL from '../service/server_url';

function ProjectCard({ project }) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Card style={{ width: '15rem' }} className='p-1'>
        <Card.Img onClick={handleShow} variant="top" src={`${SERVER_URL}/uploads/${project.projectImg}`} />
        <Card.Body>
          <Card.Title className='text-center text-primary fw-bold fs-4' style={{ fontFamily: 'Dancing Script' }} >{project?.title}</Card.Title>

        </Card.Body>
      </Card>

      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='text-warning'>Project Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col lg={3} md={6} sm={12}>
              <img src="https://theonetechnologies.com/images/og/online-job-portal-job-board-software-solution.png" width={'180'} height={'150'} alt="" />
              <div className='mt-5'>
                <Link to={project?.github}> <button className=' w-100 btn btn-info '><i className="fa-brands fa-github"></i></button></Link> <br />
                <Link to={project?.website}><button className='btn btn-danger  w-100  mt-2'><i className="fa-solid fa-link"></i></button></Link>
              </div>

            </Col>
            <Col lg={9} md={6} sm={12}>
              <div>
                <h2 style={{ fontFamily: 'Dancing Script' }} className='text-primary'>{project?.title}</h2>
                <h3 className='text-info' style={{ fontFamily: 'Dancing Script' }} >Languages: <span className='text-secondary' style={{ fontFamily: 'Moon Dance ' }} >{project?.languages}</span></h3>
                <h3 className='text-info' style={{ fontFamily: 'Dancing Script' }} >Overview: <span className='text-secondary ' style={{ fontFamily: 'Moon Dance', fontSize: '19px' }}>{project?.overview}

                </span></h3>

              </div>
            </Col>
          </Row>


        </Modal.Body>

      </Modal>
    </>
  )
}

export default ProjectCard