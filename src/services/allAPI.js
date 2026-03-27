




import { serverURL } from "./baseUrl"
import { commonAPI } from "./commonAPI"


//api for adding task

export const uploadTaskApi=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/tasks`,reqBody)
}
//api to get task in frontend
export const getUploadTaskApi=async()=>{
    return await commonAPI("GET",`${serverURL}/tasks`,"")
}


//api to delete task
export const deleteTaskApi = async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/tasks/${id}`,{})
}
//api to get a particular task


//api to update the task
export const updateTaskApi = async(id,reqBody)=>{
    return await commonAPI('PATCH',`${serverURL}/tasks/${id}`,reqBody)
}