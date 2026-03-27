import React, { useEffect } from 'react'
import { Container } from 'react-bootstrap'
import View from '../components/View'
import Graph from '../components/Graph'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import TextField from '@mui/material/TextField';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck } from '@fortawesome/free-solid-svg-icons';
import {  toast } from 'react-toastify';
import { getUploadTaskApi, uploadTaskApi } from '../services/allAPI';

function Home() {
  const [show, setShow] = useState(false);
   //for add and show it on homepage without reload
 const[add,setAdd]=useState(false)
//for modal
   const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
//state lifting data to graph


  //to store task
  const[task,setTask]=useState({
    title:"",
    description:"",
    status:""
  })
console.log(task);
//storing get task
const[tasks,setTasks]=useState([])

//function to upload task
const handleCreate=async()=>{
const {title,description,status}=task

if(!title || !description ||!status){
  toast.warning('please fill the form completely')
}else{
  
  const response=await uploadTaskApi(task)
  console.log(response);
  if(response.status>=200 && response.status<300){
     toast.success('task uploaded succesffully')
     setTask({
       title:"",
    description:"",
    status:""
     })
        getTasks()
        setAdd(true)
      
     handleClose()
  }
  else{
    toast.error('something went wrong')
  }
  

}

}

//function to get task
const getTasks=async()=>{
  const res = await getUploadTaskApi()
  setTasks(res.data);


  
  
}


useEffect(()=>{
  getTasks()
 
},[])

//for showing total task amount
  const completed = tasks.filter(item=>item.status=="completed")
  const pending = tasks.filter(item=>item.status=="pending")
 

  return (
    <>
      <Container fluid>
        <div className='row ms-md-5' >

          <h3 className='text-center mt-5'>My Tasks</h3>


          <div className='col-md-3 col-6'> <h4 className='p-3'>Total: <span className='text-warning fw-bold'>{tasks?.length}</span></h4></div>

          <div className='col-md-3 col-6'>  <h4 className='p-3'>Pending: <span className='text-warning fw-bold'>{pending?.length}</span></h4></div>
          <div className='col-md-3 col-6'><h4 className='p-3'>Completed: <span className='text-warning fw-bold'>{completed?.length}</span></h4></div>

          <div className="col-md-3 col-6 ">
            <button className='btn btn-warning' onClick={handleShow}>Create task</button>
          </div>

        </div>
        <div className="row">


          <div className="col-md-9">
            <View add={add} setAdd={setAdd}  getTasks={getTasks}/>
          </div>
          <div className="col-md-3">
            <Graph tasks={tasks} />
          </div>

        </div>
      </Container>



      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title><FontAwesomeIcon icon={faListCheck} className='me-2' />Upload Task</Modal.Title>
        </Modal.Header>
        <Modal.Body> <p>Please fill the following details</p>
          <form action="" className='mt-3 rounded border p-3 '>
            <div className='mb-3'onChange={(e)=>setTask({...task,title:e.target.value})}> <TextField id="outlined-basic" label="Enter Title" variant="outlined" className='w-100 rounded ' /></div>
            <div className='mb-3' onChange={(e)=>setTask({...task,description:e.target.value})}> <TextField id="outlined-basic" label="Enter Description" variant="outlined" className='w-100 rounded ' /></div>

            <div className='mb-3' onChange={(e)=>setTask({...task,status:e.target.value})}>
              <h5>Status:</h5>
              <input type="radio" id='completed'value="completed" name='status'/>
              <label htmlFor="completed" for='completed' className='ms-1 fw-bold'>completed</label> <br /><br />
              <input type="radio" id='pending' value="pending" name='status' />
              <label htmlFor="pending" for='pending' className='ms-1 fw-bold'>pending</label>
            
                
            </div>

          </form>
          
          
          </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} className='me-2'>
            Close
          </Button>
          <Button variant="primary" onClick={handleCreate}>
            Create
          </Button>
        </Modal.Footer>
      </Modal>


    </>
  )
}

export default Home