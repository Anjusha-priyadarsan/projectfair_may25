import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import SERVER_URL from '../service/server_url';
import { toast } from 'react-toastify'
import { EditProfileAPI } from '../service/allAPI';

function Profile() {
    const [open, setOpen] = useState(false);
    const [userDetails,setUserDetails]=useState({name:"",email:"",password:"",github:"",linkedIn:"",profile:""})
    const [existingImg,setExistingImg]=useState("")
    const [preview,setPreview]=useState("")

    useEffect(() => {
      if(sessionStorage.getItem("user"))

       {
         const existingUser=JSON.parse(sessionStorage.getItem("user"))
         setUserDetails({...userDetails,name:existingUser.name,email:existingUser?.email,password:existingUser?.password,github:existingUser.github,linkedIn:existingUser.linkedin})
         setExistingImg(existingUser.profile)
       }
    
    }, [open])

    
    useEffect(() => {
     if(userDetails.profile){

     setPreview( URL.createObjectURL(userDetails.profile))

     }
     else{
      setPreview("")
     }
    }, [userDetails.profile])
    
    const handleUpdate=async()=>{
      const {name,email,password,github,linkedIn,profile}=userDetails
      if(name&&email&&password&&github&&linkedIn){

         const reqBody = new FormData()
              reqBody.append("name", name)
              reqBody.append("email", email)
              reqBody.append("password", password)
              reqBody.append("github", github)
              reqBody.append("linkedIn", linkedIn)
              preview? reqBody.append("profile", profile):reqBody.append("profile", existingImg)
        
              // reqHeader
              const token = sessionStorage.getItem("token")
              console.log(token);
              
              if (token) {
                const reqHeader = {
                  "content-type": "multipart/form-data",
                  "Authorization": `Bearer ${token}`
                }
                try{
                  const result=await EditProfileAPI(reqBody,reqHeader)
                  console.log(result);
                  if(result.status==200){
                    setOpen(!open)
                    sessionStorage.setItem("user",JSON.stringify(result.data))
                  }
                  
        
                }
                catch(err){
                  console.log(err);
                  
                }
              
        
              }
        // api call



      }
      else{
        toast.warning("fill the firld completely")
      }
    }

  return (
    <>
     <div className='d-flex justify-content-between pt-4'>
      <h3 className='text-danger fw-bold' style={{fontFamily:'Moon Dance'}}>Profile </h3>
       <Button variant='info'
          onClick={() => setOpen(!open)}
          aria-controls="example-collapse-text"
          aria-expanded={open}
        >
          <i className="fa-solid fa-chevron-down"></i>
        </Button>
     </div>
      <Collapse in={open}>
        <div id="example-collapse-text" className=' shadow p-3 text-center rounded'>
         <label> 
          {
            existingImg==""?
            <img src={preview?preview:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVhxZCSoapcplB6zQTmkrkYzrqeNO4XrHfycWRDkLMZdYbYocb-yIO1TQYddGYqKc0hmI&usqp=CAU" }style={{height:'100px',borderRadius:'50%'}} alt="" />
            :
            <img src={preview?preview:`${SERVER_URL}/uploads/${existingImg}`} style={{height:'100px',borderRadius:'50%'}} alt="" />
          }
          <input type="file" style={{display:'none'}}  onChange={(e)=>setUserDetails({...userDetails,profile:e.target.files[0]})}/>
          </label>
         <div className="mb-2 mt-2">
          <input onChange={(e)=>setUserDetails({...userDetails,github:e.target.value})} value={userDetails?.github} type="text" className="form-control" placeholder='Github Link' />
         </div>
          <div className="mb-2">
          <input onChange={(e)=>setUserDetails({...userDetails,linkedIn:e.target.value})} value={userDetails?.linkedIn} type="text" className="form-control" placeholder='LinedIn Link' />
         </div>
         <button className='btn btn-warning w-100' onClick={handleUpdate}>Update Profile</button>
        </div>
      </Collapse>
    </>
  )
}

export default Profile