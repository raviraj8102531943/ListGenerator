import { useState } from 'react';
import  '../style/addtask.css'
function AddTask(){
    const [taskData,setTaskData]=useState({title:'',description:''});
    const [message,setMessage]=useState('');

    const handleAddTask= async(event)=>{
        event.preventDefault();
        setMessage('');

        try {
            const response = await fetch('http://localhost:8001/add-task',{
                method:'POST',
                body:JSON.stringify(taskData),
                headers:{
                    'Content-Type':'application/json'
                }
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to add task');
            }

            setMessage('Task added successfully.');
            setTaskData({title:'',description:''});
        } catch (error) {
            setMessage(error.message || 'Unable to connect to the server.');
        }
    }

    return(
        <div className='container'>
            <h1>Add New Task</h1>
            <form onSubmit={handleAddTask}>
                <label htmlFor="">Title</label>
                <input value={taskData.title} onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter Task title"/>
                <label htmlFor="">Description</label>
                <textarea value={taskData.description} onChange={(event)=>setTaskData({...taskData,description:event.target.value})} name="description" placeholder="Enter task description" id=""></textarea>
                <button type="submit" className="submit">Add New Task</button>
                {message && <p className="form-message" role="status">{message}</p>}
            </form>
        </div>
    )
}
export default AddTask;