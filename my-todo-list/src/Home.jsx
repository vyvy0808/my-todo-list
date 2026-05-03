import React, { useState, useEffect } from 'react'
import Create from './Create'
import './App.css'
import axios from 'axios'
import { BsFillCheckCircleFill, BsCircleFill, BsFillTrashFill } from "react-icons/bs"

function Home() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    axios.get('http://localhost:8080/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err))
  }, [])

  const addTodo = (newTodo) => {
    setTodos(prev => [...prev, newTodo])
  }

  const handleEdit = (id) => {
    axios.put('http://localhost:8080/update/' + id)
      .then(() => {
        setTodos(prev =>
          prev.map(todo =>
            todo._id === id ? { ...todo, done: !todo.done } : todo
          )
        )
      })
      .catch(err => console.log(err))
  }

  const handleDelete = (id) => {
    axios.delete('http://localhost:8080/delete/' + id)
      .then(() => {
        setTodos(prev => prev.filter(todo => todo._id !== id))
      })
      .catch(err => console.log(err))
  }

  return (
    <div className='home'>
      <h2>To-do List</h2>
      <Create onAdd={addTodo} />

      {
        todos.length === 0 ?
          <h2>No Record</h2> :
          todos.map(todo => (
            <div className='task' key={todo._id}>
              <div className='checkbox' onClick={() => handleEdit(todo._id)}>
                {todo.done ?
                  <BsFillCheckCircleFill className='icon' /> :
                  <BsCircleFill className='icon' />}
                <p>{todo.task}</p>
              </div>

              <div>
                <BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)} />
              </div>
            </div>
          ))
      }
    </div>
  )
}

export default Home