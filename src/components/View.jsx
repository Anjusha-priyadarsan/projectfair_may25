import React, { useContext, useEffect, useState } from 'react'
import Add from './Add'
import Edit from './Edit'
import { deleteProjectAPI, getuserProjectAPI } from '../service/allAPI'
import { addProjectResponseContext, editProjectResponseContext } from '../context/ContextAPI'


function View() {
  const [userProjects, setUserProjects] = useState([])
  const { addResponse } = useContext(addProjectResponseContext)
  const { editResponse } = useContext(editProjectResponseContext)

  useEffect(() => {

    getUserProjects()

  }, [addResponse, editResponse])

  const getUserProjects = async () => {

    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await getuserProjectAPI(reqHeader)
        console.log(result);
        setUserProjects(result.data)


      }
      catch (err) {
        console.log(err);

      }
    }

  }

  const deleteProject = async (id) => {

    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`
      }

      try {
        const result = await deleteProjectAPI(id, reqHeader)
        console.log(result);
        if(result.status==200){
          getUserProjects()
        }


      }
      catch (err) {
        console.log(err);

      }
    }



  }

  return (
    <>
      <div className='d-flex justify-content-between'>
        <h3>All projects</h3>
        <Add />

      </div>
      <div className='mt-3'>
        {userProjects?.length > 0 ?
          userProjects?.map(pro => (
            <div className='border border-2 border-warning rounded p-3 d-flex align-items-center justify-content-between mt-2'>
              <h2 className='text-info' style={{ fontFamily: 'Dancing Script' }}>{pro.title}</h2>
              <div className='d-flex align-items-center'>
                <Edit project={pro} />
                <i className="fa-brands fa-github ms-3 fa-lg text-primary"></i>
                <button className='btn' onClick={()=>deleteProject(pro?._id)}><i className="fa-solid fa-trash text-danger me-2"></i></button>
              </div>

            </div>
          ))
          :
          <div className='text-danger fw-bold mt-3'>No Projects Added Yet</div>
        }
      </div>

    </>
  )
}

export default View