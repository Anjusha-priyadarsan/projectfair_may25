import commonAPI from "./commonAPI";
import SERVER_URL from "./server_url";


// register api

export const registerAPI=async(reqBody)=>{
  return await  commonAPI('POST',`${SERVER_URL}/register`,reqBody)

}

// login api

export const loginAPI=async(reqBody)=>{
  return await  commonAPI('POST',`${SERVER_URL}/login`,reqBody)

}

// add project

export const addProjectAPI=async(reqBody,reqHeader)=>{

  return await commonAPI('POST',`${SERVER_URL}/add-project`,reqBody,reqHeader)

}

// get home projects

export const getHomeProjectAPI=async()=>{

  return await commonAPI('GET',`${SERVER_URL}/get-home-projects`,{})

}
// get home projects

export const getallProjectAPI=async(searckey,reqHeader)=>{

  return await commonAPI('GET',`${SERVER_URL}/get-all-projects?search=${searckey}`,{},reqHeader)

}
// get user projects

export const getuserProjectAPI=async(reqHeader)=>{

  return await commonAPI('GET',`${SERVER_URL}/get-user-projects`,{},reqHeader)

}

// edit project

export const EditProjectAPI=async(pid,reqBody,reqHeader)=>{

  return await commonAPI('PUT',`${SERVER_URL}/edit-project/${pid}`,reqBody,reqHeader)

}
// delete project

export const deleteProjectAPI=async(pid,reqHeader)=>{

  return await commonAPI('DELETE',`${SERVER_URL}/delete-project/${pid}`,{},reqHeader)

}
// edit project

export const EditProfileAPI=async(reqBody,reqHeader)=>{

  return await commonAPI('PUT',`${SERVER_URL}/edit-profile`,reqBody,reqHeader)

}
