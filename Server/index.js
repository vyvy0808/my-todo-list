const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const TodoModel = require('./Model/Todo')

const app = express()
app.use(cors())
app.use(express.json())

const uri = "mongodb+srv://23521826_db_user:K8uspuUjggC.wW@cluster0.xf426wu.mongodb.net/todoList?retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => console.log("✅ Connected MongoDB Atlas"))
  .catch(err => console.error("❌ Error:", err));


// CREATE
app.post('/add', (req, res) => {
    const task = req.body.task;

    TodoModel.create({ task: task })
        .then(result => res.json(result))
        .catch(err => res.json(err))
})

// READ
app.get('/get', (req, res) => {
    TodoModel.find()
        .then(result => res.json(result))
        .catch(err => res.json(err))
})

// UPDATE
app.put('/update/:id', (req, res) => {
    const id = req.params.id;

    TodoModel.findByIdAndUpdate(id, { done: true }, { new: true })
        .then(result => res.json(result))
        .catch(err => res.json(err))
})

// DELETE
app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;

    TodoModel.findByIdAndDelete(id)
        .then(result => res.json(result))
        .catch(err => res.json(err))
})

app.listen(8080, () => {
    console.log("🚀 Server running on port 8080")
})