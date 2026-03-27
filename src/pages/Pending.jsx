import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck,faTrash,faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { deleteTaskApi, getUploadTaskApi } from '../services/allAPI';

function Pending() {
  //store task
  const[task,setTask]=useState([])
  const[pendDel,setPendDel]=useState(false)

//get data
  const getTask=async()=>{
    const result=await getUploadTaskApi()
   setTask(result.data);
    
  }
  //delete data
  const handleDelete=async(id)=>{
    const res = await deleteTaskApi(id)
    console.log(res);
    setPendDel(true)
    
  }
   
  useEffect(()=>{
    getTask()
    setPendDel(false)
  },[pendDel])

  const pending = task.filter(item=>item.status=="pending")
  console.log(pending);
  
  return (
    <>
      <div className='container'>
        <div className="row">
          <div className="col-md-9">
 <div className="row">
  
         {pending?.length>0? pending.map((item)=>(<div className="col-md-6 col-12 col-sm-6 col-lg-4 my-3 " key={item.id} style={{ overflowX: 'auto' }}>
  
            <Card style={{ width: '100%' }} className='shadow'>
  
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
                  <div className='me-3 border border-dark rounded bg-primary p-2'>{item.status}</div>
                 
                </div>
              </Card.Body>
            </Card>
  
  
  
          </div>)) :
          <h1 className='text-primary m-5'>No Pending works 👏 </h1>}
             
        
  
  
  
  
  
  
        </div>
          </div>
          <div className="col-md-3">
            <div className='border border-2 my-3'>
            
             <img className='ms-5 mb-2' src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyZWlwd2RueGM1MjBhaXRscHAzZ2sxYjM0cm04bW4wMG9vNWhjbzMweSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VHOF8pfPZOt9p018zw/200.gif" alt="" />
            </div>
          </div>
        </div>

       
     </div>
    
    
    
    
    </>
  )
}

export default Pending