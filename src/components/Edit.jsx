import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import SERVER_URL from '../service/server_url';
import { toast } from 'react-toastify'
import { EditProjectAPI } from '../service/allAPI';
import { editProjectResponseContext } from '../context/ContextAPI';

function Edit({project}) {

    const [projectDetails, setProjectDetails] = useState({ title: project?.title, languages: project?.languages, github:project?.github, website:project?.website, overview: project?.overview, projectImg: "" })
    console.log(projectDetails);
    const [imgFileStatus, setImgFileStatus] = useState(false)
    const [preview, setPreview] = useState("")
    
   const [show, setShow] = useState(false);
     const{setEditResponse}=useContext(editProjectResponseContext)
   

    useEffect(() => {
   
       if (projectDetails.projectImg.type == "image/png" || projectDetails.projectImg.type == "image/jpg" || projectDetails.projectImg.type == "image/jpeg") {
         setImgFileStatus(true)
         setPreview(URL.createObjectURL(projectDetails.projectImg))
   
   
       }
       else {
         setPreview("")
         setImgFileStatus(false)
         setProjectDetails({ ...projectDetails, projectImg: "" })
   
       }
   
   
   
     }, [projectDetails.projectImg])
   
  
    const handleClose = () => {
      setShow(false);
      setProjectDetails({ title: project?.title, languages: project?.languages, github:project?.github, website:project?.website, overview: project?.overview, projectImg: "" })
      
    }
    const handleShow = () =>{ 
      setShow(true);
          setProjectDetails({ title: project?.title, languages: project?.languages, github:project?.github, website:project?.website, overview: project?.overview, projectImg: "" })

    }

      const handleUpdate =async () => {
        const { title, languages, github, website, overview, projectImg } = projectDetails
        if (title && languages && github && website && overview) {
        // reqBody
          const reqBody = new FormData()
          reqBody.append("title", title)
          reqBody.append("languages", languages)
          reqBody.append("github", github)
          reqBody.append("website", website)
          reqBody.append("overview", overview)
          reqBody.append("projectImg",preview?projectImg:project?.projectImg)
    
          // reqHeader
          const token = sessionStorage.getItem("token")
          console.log(token);
          
          if (token) {
            const reqHeader = {
              "content-type": preview?"multipart/form-data":"application/json",
              "Authorization": `Bearer ${token}`
            }
            try{
              const result=await EditProjectAPI(project?._id,reqBody,reqHeader)
              console.log(result);
              if(result.status==200){
                handleClose()
                setEditResponse(result)
              }
              

            }
            catch(err){
              console.log(err);
              
            }
          }
        }
        else {
          toast.warning("enter the field completely")
        }
      }
  return (
    <>
    <button onClick={handleShow} className='btn'><i className="fa-solid fa-edit text-success fa-lg"></i></button>
      <Modal size='lg'
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='fs-2 text-warning fw-bold' style={{ fontFamily: 'Moon Dance' }}>Update Project Details!!!</Modal.Title>
        </Modal.Header>
          <Modal.Body>
          <div className="row">
            <div className="col-lg-2">

              <label>
                <img className='img-fluid rounded' src={preview?preview:`${SERVER_URL}/uploads/${project?.projectImg}`} alt="" />
                <input onChange={(e) => setProjectDetails({ ...projectDetails, projectImg: e.target.files[0] })} type="file" style={{ display: 'none' }} />
              </label>
              {!imgFileStatus && <p className='text-primary mt-1'>*Upload image (jpg/jpeg/png) files only</p>
              }            </div>
            <div className="col-lg-10">
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, title: e.target.value })} type="text" placeholder='Project title' className="form-control" value={projectDetails?.title} />
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, languages: e.target.value })} type="text" placeholder='Languaged used' className="form-control"  value={projectDetails?.languages}/>
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, github: e.target.value })} type="text" placeholder='Github Link' className="form-control"   value={projectDetails?.github}/>
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, website: e.target.value })} type="text" placeholder='website Link' className="form-control"   value={projectDetails?.website}/>
              </div>
            </div>
            <div className="mb-2">
              <textarea type="text" onChange={(e) => setProjectDetails({ ...projectDetails, overview: e.target.value })}  value={projectDetails?.overview} placeholder='Project Overview' className="form-control" />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="warning" onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Edit