import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify'
import { addProjectAPI } from '../service/allAPI';
import { addProjectResponseContext } from '../context/ContextAPI';


function Add() {
  const [show, setShow] = useState(false);
  const [projectDetails, setProjectDetails] = useState({ title: "", languages: "", github: "", website: "", overview: "", projectImg: "" })
  console.log(projectDetails);
  const [imgFileStatus, setImgFileStatus] = useState(false)
  const [preview, setPreview] = useState("https://t4.ftcdn.net/jpg/02/17/88/73/360_F_217887350_mDfLv2ootQNeffWXT57VQr8OX7IvZKvB.jpg")
  
  const{setAddResponse}=useContext(addProjectResponseContext)
  useEffect(() => {

    if (projectDetails.projectImg.type == "image/png" || projectDetails.projectImg.type == "image/jpg" || projectDetails.projectImg.type == "image/jpeg") {
      setImgFileStatus(true)
      setPreview(URL.createObjectURL(projectDetails.projectImg))


    }
    else {
      setPreview("https://t4.ftcdn.net/jpg/02/17/88/73/360_F_217887350_mDfLv2ootQNeffWXT57VQr8OX7IvZKvB.jpg")
      setImgFileStatus(false)
      setProjectDetails({ ...projectDetails, projectImg: "" })

    }



  }, [projectDetails.projectImg])

  const handleClose = () => {
    setProjectDetails({ title: "", languages: "", github: "", website: "", overview: "", projectImg: "" })
    setShow(false);
  }
  const handleShow = () => setShow(true);

  const handleUpload =async () => {
    const { title, languages, github, website, overview, projectImg } = projectDetails
    if (title && languages && github && website && overview && projectImg) {


      // reqBody

      const reqBody = new FormData()
      reqBody.append("title", title)
      reqBody.append("languages", languages)
      reqBody.append("github", github)
      reqBody.append("website", website)
      reqBody.append("overview", overview)
      reqBody.append("projectImg", projectImg)

      // reqHeader
      const token = sessionStorage.getItem("token")
      console.log(token);
      
      if (token) {
        const reqHeader = {
          "content-type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
        try{
          const result=await addProjectAPI(reqBody,reqHeader)
          console.log(result);
          if(result.status==200){
            toast.success("project added successfully")
            setAddResponse(result)
            handleClose()
          }
          else{
            if(result.status==406){
              toast.error(result.response.data)
            }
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
      <button onClick={handleShow} className='btn btn-warning fw-bold text-light'>+ New Project</button>
      <Modal size='lg'
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='fs-2 text-warning fw-bold' style={{ fontFamily: 'Moon Dance' }}>Add Project Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-lg-2">

              <label>
                <img className='img-fluid rounded' src={preview} alt="" />
                <input onChange={(e) => setProjectDetails({ ...projectDetails, projectImg: e.target.files[0] })} type="file" style={{ display: 'none' }} />
              </label>
              {!imgFileStatus && <p className='text-primary mt-1'>*Upload image (jpg/jpeg/png) files only</p>
              }            </div>
            <div className="col-lg-10">
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, title: e.target.value })} type="text" placeholder='Project title' className="form-control" />
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, languages: e.target.value })} type="text" placeholder='Languaged used' className="form-control" />
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, github: e.target.value })} type="text" placeholder='Github Link' className="form-control" />
              </div>
              <div className="mb-2">
                <input onChange={(e) => setProjectDetails({ ...projectDetails, website: e.target.value })} type="text" placeholder='website Link' className="form-control" />
              </div>
            </div>
            <div className="mb-2">
              <textarea type="text" onChange={(e) => setProjectDetails({ ...projectDetails, overview: e.target.value })} placeholder='Project Overview' className="form-control" />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="warning" onClick={handleUpload}>Upload</Button>
        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Add