const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const TodoModel = require('./Model/Todo')
const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127:27017/test')
app.post('/add', (req,res => {
    const task = req.body.task;
    TodoModel.create({   
        task: task
    })
    .then(result => res.json(result))
    .catch(err => res.json(err))
}))

app.get('/get', (req, res => {
    TodoModel.find()
        .then(result => res.json(result))
        .catch(err => res.json(err))
}))

app.put('/update/:id', (req, res => {
    const id = req.params;
    const task = TodoModel.findByIdAndUpdate({_id: id}, {done: true})
                        .then(result => res.json(result))
                        .catch(err => res.json(err))
}))

app.delete('/delete/:id', (req, res => {
    const id = req.params;
    const task = TodoModel.findByIdAndDelete({_id: id})
                        .then(result => res.json(result))
                        .catch(err => res.json(err))
}))

app.listen(8080, () => {
    console.log("Server is running on port 8080")
})