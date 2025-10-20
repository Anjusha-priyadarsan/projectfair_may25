import React, { useEffect, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { getallProjectAPI } from '../service/allAPI'


function Projects() {
  const [projects, setProjects] = useState([])
  const [searchKey,setSearchkey]=useState("")
  
  useEffect(() => {
    getProjects()
  }, [searchKey])

  const getProjects = async () => {

    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`
      }

      try {

        const result = await getallProjectAPI(searchKey,reqHeader)
        console.log(result);
        setProjects(result.data)


      }
      catch (err) {
        console.log(err);

      }

    }

  }
  return (
    <>

      <div className="text-warning d-flex align-items-center justify-content-between px-5 my-5">
        <h1>All Projects</h1>
        <input onChange={(e)=>setSearchkey(e.target.value)} type="text" placeholder='search by language' className='form-control w-50' />
      </div>
      <div className="row">
        {projects?.length > 0 ?
          projects.map(pro => (
            <div className="col-lg-3">
              <div className='me-5'>
                <ProjectCard project={pro} />
              </div>
            </div>
          ))

          :
          <div className='text-danger fw-bold mt-5'>No Projects Found</div>
        }
      </div>


    </>
  )
}

export default Projects