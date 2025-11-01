import React, { useState } from 'react'

const Task = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    const handleSubmit = (e)=>{
        e.preventDefault();
        setTasks([...tasks,{text: task, completed:false }])
        console.log("The tasks are:",tasks)
        setTask("")
    }
    const handleDelete = (deletIndex)=>{
      setTasks(tasks.filter((element, index)=>{
        return index!==deletIndex;
      }))
    }
    const handleComplete = (indexOfComp)=>{
        setTasks(tasks.map((element, index)=>{
          return   index === indexOfComp ? { ...element, completed: !element.completed } : element
        }))
    }
  return (
    <>
    <div className='container'>
    <div className='entry' >
     <form onSubmit={handleSubmit} >
        <input 
         type="text" 
         value={task}
         onChange={(e)=>setTask(e.target.value)}
         className='input'
         placeholder='Enter Task...'
         required
        />
        <br />
        <button className='button'>Add Task</button>
     </form>
     </div>
     <div className='show'>
     <ul>
     {tasks.length===0?
     <p>Write any Tasks</p>:
        tasks.map((element,index)=>{
          return <div key={index}>
              <li className='list' style={{textDecoration:element.completed?'line-through':'none'}}>{element.text}</li> 
              <button className='complete' onClick={()=>handleComplete(index)}>{element.completed?'undo':'complete'}</button> 
              <button className='delete' onClick={()=>handleDelete(index)}>Delete</button>
            </div>
          
        })
     }
     </ul>
     </div>
     </div>
    </>
  )
}

export default Task