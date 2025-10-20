import React from 'react'
import Header from '../components/Header'
import Profile from '../components/Profile'
import { Col, Row } from 'react-bootstrap'
import View from '../components/View'
import { useEffect } from 'react'
import { useState } from 'react'


function Dashboard() {
    const [userName, setUserName] = useState("")

    useEffect(() => {

        if (sessionStorage.getItem("user")) {
            setUserName(JSON.parse(sessionStorage.getItem("user")).name)
        }
        else {
            setUserName("")
        }

    }, [])

    return (
        <>
            <Header />
            <div className='container-fluid'>
                <Row>
                    <Col lg={8} md={8} sm={12}>
                        <h1 className='mt-3  text-danger' style={{ fontFamily: 'Moon Dance' }}>Welcome <span className='text-info'>{userName} </span></h1>
                        <View />

                    </Col>
                    <Col lg={4} md={4} sm={12}>
                        <Profile />
                    </Col>
                </Row>
            </div>

        </>
    )
}

export default Dashboard