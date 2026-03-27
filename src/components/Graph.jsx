import React from 'react'

function Graph({tasks}) {



 
  //for showing total task amount
    const completed = tasks.filter(item=>item.status=="completed")
    const pending = tasks.filter(item=>item.status=="pending")
    const cpercent =( completed?.length/tasks?.length)*100
    const ppercent = (pending?.length/tasks?.length)*100
    const Fp=ppercent.toFixed(2)
    const Fc=cpercent.toFixed(2)
   let message=""
   if(Fp==Fc){
    message="😑 Balanced.Try to complete more tasks"
   }else if(Fc>Fp){
    message="🔥You are doing great keep it up"
   }else{
    message="⚠️ Pending tasks are high need improvement"
   }
  
  return (
    <>
    <div className='container'>

     <div className="row mt-5 flex-column">
      <div className="col-md-6 mb-5 border bg-dark text-light" >
       Completed: {Fc}%
      </div>
    
      <div className="col-md-6 border bg-danger text-light mb-5 " >
        Pending: {Fp}%
      </div>

      <div>
       <p className='fs-5 fw-bold'> {message}</p></div>
     </div>

    </div>
    
    
    
    
    </>
  )
}

export default Graph