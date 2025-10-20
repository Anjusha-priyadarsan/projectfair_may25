import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { getHomeProjectAPI } from '../service/allAPI'
import { toast } from 'react-toastify'


function Landing() {

    const [homePojects, setHomeProjects] = useState([])
    const navigate=useNavigate()

    useEffect(() => {
        getHomeProjects()
    }, [])

    const getHomeProjects = async () => {
        try {
            const result = await getHomeProjectAPI()
            console.log(result);
            setHomeProjects(result.data)
            

        }
        catch (err) {
            console.log(err);

        }
    }

    const handleProject=()=>{
        if(sessionStorage.getItem("token")){
            navigate('/projects')

        }
        else{
        toast.warning("please login to expolre more projecrs")
        }
    }
    return (
        <>
            {/* first section */}
            <Row>
                <Col lg={6} md={6} sm={12} className='p-5'>
                    <div className='ms-5 ps-4 ' style={{ marginTop: '120px' }}>
                        <h1 style={{ fontFamily: 'Dancing Script' }} className='text-warning  '><i className="fa-brands fa-docker text-primary me-3"></i>Project Fair</h1>
                        <p className='fs-5 mt-4' style={{ fontFamily: 'Moon Dance' }} >One top destination for all software development pojects. where user can add and mange their projects.As well as access all projects available in our website..what are you waiting for!!!</p>
                        {

                            sessionStorage.getItem("token") ?
                                <Link to={'/dashboard'}> <button className='btn btn-primary'> Manage Your Projects</button></Link>
                                :
                                <Link to={'/login'}> <button className='btn btn-primary'> Start To Explore</button></Link>
                        }

                    </div>        </Col>
                <Col md={6} sm={12} className='pt-3'>
                    <img src="https://i.postimg.cc/y85FhndQ/vector-illustration-of-business-people-working-at-the-office-with-cityscape-in-the-background-group.png" alt="" className='img-fluid mt-5' />
                </Col>
            </Row>
            {/* moving card */}
            <div className="mt-5 text-center">
                <h1 style={{ fontFamily: 'Dancing Script' }} className='my-5 text-warning'>Explore Our Projects</h1>
                <marquee >
                    <div className="d-flex">
                      { homePojects?.length>0&&
                       homePojects?.map(pro=>(
                        <div className='me-5'>
                            <ProjectCard project={pro} />
                        </div>
                       ))
                        
                        }
                    </div>


                </marquee>
                <button onClick={handleProject} className='btn btn-link mt-5'>click here to view more projects</button>
            </div>


        </>
    )
}

export default Landing