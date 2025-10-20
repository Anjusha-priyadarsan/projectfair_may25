import React, { useContext } from 'react'
import { useState } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../service/allAPI'
import { toast } from 'react-toastify'
import { tokenAuthenticationContext } from '../context/ContextAPI'




function Auth({ insideRegister }) {
    const [userData, setUserData] = useState({ name: "", email: "", password: "" })
    console.log(userData);
    const [logedIn,setLogedIn]=useState(false)
    const {setAutherized}=useContext(tokenAuthenticationContext)

    const navigate=useNavigate()

    const handleRegister = async () => {

        const { name, email, password } = userData

        if (name && email && password) {
            try {

                const result = await registerAPI(userData)
                console.log(result);
                if(result.status==200){
                    toast.success(`welcome ${result.data.name}...please login to explore our site`)
                    navigate('/login')
                    setUserData({name:"",email:"",password:""})
                }
                else{
                    if(result.status==406){
                    toast.error(result.response.data)
                    setUserData({name:"",email:"",password:""})

                    }
                }


            }
            catch (err) {
                console.log(err);

            }
        }
        else {
           toast.warning("fill the form completely")
        }


    }

    const handleLogin=async()=>{

        if(userData.email && userData.password){
            // api call
            try{

                const result=await loginAPI(userData)
                console.log(result);
                if(result.status==200){
                    sessionStorage.setItem("user",JSON.stringify(result.data.user))
                    sessionStorage.setItem("token",result.data.token)
                    setLogedIn(true)
                   setTimeout(() => {
                     setUserData({ name: "", email: "", password: "" })
                    navigate('/')
                    setLogedIn(false)
                    
                   }, 3000);
                   setAutherized(true)

                }
                else{
                    if(result.status==404){
                        toast.error(result.response.data)
                        setUserData({ name: "", email: "", password: "" })

                    }
                }
                

            }
            catch(err){
                console.log(err);
                

            }
        }
        else{
            toast.warning("enter email and password")
        }

    }
    return (
        <div style={{ minHeight: '100vh' }}>

            <div className=' rounded shadow m-5'>
                <Row>
                    <Col lg={6} md={6} sm={12}>
                        <img src="https://i.postimg.cc/zfjZyd8M/online-dating-app-login-illustration-valentine-s-day-love-match-mobile-leaves-gradient-character-ill.png" alt="" />
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                        <div className='p-5 mt-5'>
                            <h3> <h1 style={{ fontFamily: 'Dancing Script' }} className='text-warning  '><i className="fa-brands fa-docker text-primary me-3"></i>Project Fair</h1></h3>
                            <p className='text-danger'>Sign {" " + insideRegister ? 'Up' : 'In'}  To Your Account</p>
                            {insideRegister && <div className='mb-2'>
                                <input onChange={(e) => setUserData({ ...userData, name: e.target.value })} value={userData.name} type="text" placeholder='User Name' className='form-control' />
                            </div>}
                            <div className='mb-2'>
                                <input onChange={(e) => setUserData({ ...userData, email: e.target.value })} value={userData.email} type="email" placeholder='Email Address' className='form-control' />
                            </div>
                            <div className=''>
                                <input onChange={(e) => setUserData({ ...userData, password: e.target.value })} value={userData.password} type="password" placeholder='Password' className='form-control' />
                            </div>
                            {
                                insideRegister ?
                                    <button onClick={handleRegister} className='btn btn-warning w-100 mt-4'>Sign Up</button>
                                    :
                                    <button className='btn btn-warning w-100 mt-4' onClick={handleLogin}>Sign In   {logedIn&&<Spinner animation="border" variant="secondary" />}</button>
                            }
                            {
                                insideRegister ? <p className='mt-2'>Alreday have an account? <Link className='' to={'/login'}>Login</Link ></p>
                                    :
                                    <p className='mt-2'>Don't have an account? <Link className='' to={'/register'}>Reister</Link ></p>
                            }
                        </div>
                    </Col>
                </Row>

            </div>




        </div>
    )
}

export default Auth