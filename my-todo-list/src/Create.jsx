import { useState } from "react"
import React from "react"
import './App.css'
import axios from "axios"

function Create() {
    const {task, setTask} = useState()
  const handleAdd = () => {
    axios.post('http://localhost:8080/add', {task: task})
        .then(result => console.log(result))
        .catch(err => console.log(err))
    }
  return (
    <div className="create_form">
        <input type="text" name="" id="" placeholder="Enter Task" onChange = {() => setTask(e.target.value)}/>
        <button type="button" onClick={handleAdd}>Add</button>
    </div>
  )
}

export default Create
