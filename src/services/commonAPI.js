import axios from "axios"

export const commonAPI =async (httpmethod,url,reqBody)=>{
        const reqConfig={
            method:httpmethod,
            url:url,
            data:reqBody,
            headers:{"Content_Type":"application/json"}
        }

   return await axios(reqConfig).then((result)=>{
        return result
    }).catch((error)=>{
         return error
    })
}