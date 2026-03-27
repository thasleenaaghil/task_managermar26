import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck,faTrash,faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { deleteTaskApi, getUploadTaskApi, updateTaskApi, uploadTaskApi } from '../services/allAPI';

function Completed() {
  const[task,setTask]=useState([])
  //delete status update
  const[delecomp,setDeleComp]=useState(false)

  //to get completed task
  const getTask = async()=>{
    const result = await getUploadTaskApi()
  setTask(result.data);
  
  }

  //to delete task
  const handleDelete=async(id)=>{
    const result = await deleteTaskApi(id)
    console.log(result);
    setDeleComp(true)
    
  }

  useEffect(()=>{
    getTask()
    setDeleComp(false)
  },[delecomp])
  const completed = task.filter(item=>item.status=="completed")
  console.log(completed);
  
  return (
    <>
      <div className='container'>
        <div className="row">
          <div className="col-md-9">
 <div className="row ">
  
         {completed?.length>0? completed.map((item)=>( <div className="col-md-6 col-12 col-sm-6 col-lg-4 my-3 " key={item.id} style={{ overflowX: 'auto' }} >
  
            <Card style={{ width: '' }} className='shadow'>
  
              <Card.Body>
               <div className='d-flex'> <Card.Title><FontAwesomeIcon icon={faListCheck} className='me-2' />{item?.title}</Card.Title>
               <div className='d-flex ms-auto'>
               
               <Card.Title >  <FontAwesomeIcon icon={faTrash} className='text-primary' onClick={()=>handleDelete(item?.id)} /></Card.Title>
               </div>
               
               </div>
                <Card.Text>
                 {item?.description}
                </Card.Text>
  
                <div className='d-flex'>
                  <div className='me-3 border border-dark rounded bg-primary p-2'>Completed</div>
                 
                </div>
              </Card.Body>
            </Card>
  
  
  
          </div>))
         
        :
      <h1 className='text-primary m-5'>No Completed Task 😑</h1>
          
          }
        
       
  
  
  
  
  
  
  
        </div>
          </div>
          <div className="col-md-3">
            <div className='border border-2 my-3'>
             
             <img className='ms-5 mb-2' src="https://media0.giphy.com/media/v1.Y2lkPTZjMDliOTUyeGVjMmJwNjdsYWI5dmR5N3RlNjR3enZmeHFsNzc1bnlmbnN4eDF3dCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/qGrQYPWhKoKNzI40Zy/200.gif" alt="" />
             
           
            </div>
          </div>
        </div>

       
     </div>
    
    </>
  )
}

export default Completed