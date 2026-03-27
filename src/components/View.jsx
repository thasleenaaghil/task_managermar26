import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck,faTrash,faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TextField from '@mui/material/TextField';
import { deleteTaskApi, getUploadTaskApi, updateTaskApi } from '../services/allAPI';
import { toast } from 'react-toastify';


function View({add,setAdd,getTasks}) {
  const[task,setTask]=useState([])
  //for delete and show it on homepage without reload 
  const [reload,setReload]=useState(false)
  //when click edit icon
  const[selectTask,setSelectedTask]=useState(null)
  const[edit,setEdit]=useState(false)

  //updation of task
  const[upTask,setUpTask]=useState({
     title:"",
    description:"",
    status:"completed"
  })
 console.log(upTask);
 

const [show, setShow] = useState(false);
  
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    //to get task
    const getTask=async()=>{
    
      const response = await getUploadTaskApi()
      setTask(response.data);
   
      
    }

    //to delete task
   const handleDelete=async(id)=>{
       setReload(true)
    const response = await deleteTaskApi(id)
    getTasks()//calling home function
 
    console.log(response);
    
   }
   //to edit the task
  const handleEdit=(item)=>{
     handleShow()
     setSelectedTask(item)
     setEdit(true)
  }

   //to update the task
   const handleUpdate=async()=>{
      const {title,description,status}=upTask
      
      if(!title || !description ||!status){
        toast.warning('please fill the form completely')
        return;
      }else{
        
        const response=await updateTaskApi(upTask.id,upTask)
        console.log(response);
        if(response.status>=200 && response.status<300){
           toast.success('task updated succesffully',{
            autoClose:2000
           })
           getTasks()
           setUpTask({
             title:"",
          description:"",
          status:""
           })
              setEdit(true)
           handleClose()
        }
        else{
          toast.error('something went wrong')
        }
        
      
      }
   }
useEffect(()=>{
  if(selectTask){
    setUpTask(selectTask)
  }
},[selectTask])
   useEffect(()=>{
     getTask()
     setAdd(false)
     setReload(false)
     setEdit(false)
   },[add,reload,edit])
  return (
    <>

     <div className='container'>
        <div className="row">
  
         {task?.length>0? task.map((item)=>( <div className="col-md-6 col-12 col-sm-6 col-lg-4 mt-3 " key={item.id} style={{ overflowX: 'auto' }} >
  
            <Card style={{ width: '' }} className='shadow'>
  
              <Card.Body>
               <div className='d-flex'> <Card.Title><FontAwesomeIcon icon={faListCheck} className='me-2' />{item.title}</Card.Title>
               <div className='d-flex ms-auto'>
                 <Card.Title><FontAwesomeIcon icon={faPenToSquare} className='me-2 text-primary' onClick={()=>handleEdit(item)}/></Card.Title>
               <Card.Title >  <FontAwesomeIcon icon={faTrash} className='text-primary' onClick={()=>handleDelete(item?.id)}/></Card.Title>
               </div>
               
               </div>
                <Card.Text>
                 {item.description}
                </Card.Text>
  
                <div className='d-flex'>
                  <div className='me-3 border border-dark rounded bg-primary p-2'>{item.status}</div>
                   
                  
                </div>
              </Card.Body>
            </Card>
  
  
  
          </div>)):
          <p className='text-primary fs-5 m-5'>No Task Created</p>
  }
  
  
  
  
  
  
        </div>
     </div>

  <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title><FontAwesomeIcon icon={faListCheck} className='me-2' />Update Task</Modal.Title>
        </Modal.Header>
        <Modal.Body> <p>Please fill the following details</p>
          <form action="" className='mt-3 rounded border p-3 '>
            <div className='mb-3'  onChange={(e)=>setUpTask({...upTask,title:e.target.value})}> <TextField id="outlined-basic"   variant="outlined" className='w-100 rounded 'value={upTask.title || ""} /></div>
            <div className='mb-3'  onChange={(e)=>setUpTask({...upTask,description:e.target.value})}> <TextField id="outlined-basic"  value={upTask.description || ""} className='w-100 rounded ' /></div>

             <div className='mb-3' >
              <h5>Status:</h5>
              <input type="radio" id='completed'value="completed" checked={upTask.status=="completed"} name='status' onChange={(e)=>setUpTask({...upTask,status:e.target.value})} />
              <label htmlFor="completed" for='completed' className='ms-1 fw-bold'>completed</label> <br /><br />
              <input type="radio" id='pending' value="pending" checked={upTask.status=="pending"} name='status'onChange={(e)=>setUpTask({...upTask,status:e.target.value})} />
              <label htmlFor="pending" for='pending'className='ms-1 fw-bold'>pending</label>
                
            </div>

          </form>
          
          
          </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} className='me-2'>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>

    </>
    
  )
}

export default View