import React, { createContext, useState } from 'react'

export const addProjectResponseContext = createContext()
export const editProjectResponseContext = createContext()
export const tokenAuthenticationContext = createContext()


function ContextAPI({ children }) {
    const [addResponse, setAddResponse] = useState({})
    const [editResponse, setEditResponse] = useState({})
    const [isAuthorized, setAutherized]=useState(sessionStorage.getItem("token"))

    return (
        <>

         <tokenAuthenticationContext.Provider value={{isAuthorized,setAutherized}}>
              <editProjectResponseContext.Provider value={{editResponse,setEditResponse}}>
                    <addProjectResponseContext.Provider value={{ addResponse, setAddResponse }} >
                        {children}
                    </addProjectResponseContext.Provider>
              </editProjectResponseContext.Provider>
         </tokenAuthenticationContext.Provider>


        </>
    )
}

export default ContextAPI