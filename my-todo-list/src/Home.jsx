import React, {useState} from 'react'
import Create from './Create'
import './App.css'
import { Error } from 'mongoose'

function Home() {
  const [todos, setTodos] = useState([])
  useEffect(()=>{
    axios.get('http://localhost:8080/get')
        .then(result => setTodos(result.data))
        .catch(err => console.log(err))
  })

  const handleEdit = ((id)=>{
    axios.put('http://localhost:8080/update/' + id)
        .then(result => {
            location.reload()
        })
        .catch(err => console.log(err))

  })

    const handleDelete = ((id)=>{
        axios.delete('http://localhost:8080/delete/' + id)
            .then(result =>  console.log(err))
            .catch(err => console.log(err))
    })


  return (
    <div className='home'>
        <h2>To-do List</h2>
        <Create/>
        {
            todos.length === 0?
            <div>
                <h2>No Record</h2>
            </div>:
            todos.map(todo => (
                <div className = 'task'>
                    <div className = 'checkbox' onClick={() => handleEdit(todo._id)}>
                        {todo.done?
                            <BsFillCheckCircleFill className = 'icon'></BsFillCheckCircleFill>:
                            <BsCircleFill className = 'icon'/>}
                        <p>{todo.task}</p>
                    </div>
                    <div>
                        <span>
                            <BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)}></BsFillTrashFill>
                        </span>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default Home
