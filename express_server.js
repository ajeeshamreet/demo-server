const express = require('express')
const app = express() //require is syncronous in nature
const cors = require('cors')

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    importance: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    importance: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    importance: false
  }
]

app.use(cors())
app.use(express.static('dist'))
app.use(express.json()) //middleware to covt json to obj

// app.get('/', (request, response) => {
//   response.send('<h1>Welcome to Landing Page</h1>')
// })

app.get('/api/notes', (request, response) => {
//   response.send(JSON.stringify(notes))  by def sets to text/html which can lead to parsing issue
  response.json(notes) //by def application/json
})

const generateId = () => {
  const maxId = notes.length > 0 ? Math.max(...notes.map(item => Number(item.id))) : 0
  return String(maxId + 1)
}

app.post('/api/notes', (req, res) => {
  const body = req.body;

  if(!body.content){
    return res.status(400).json({
      error: 'content missing'
    })
  }

  const note = {
    content: body.content,
    importance: body.importance || false,
    id: generateId()
  }

  notes = notes.concat(note) //concat > push coz duplicate is created insted of inplace changes
  res.status(201).json(note)
})

app.get('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const note = notes.find(item => item.id === id)
  if(note){
    res.json(note)
  } else{
    res.status(404).end()
  }
})

app.delete('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  notes = notes.filter(item => item.id !== id)
  res.status(204).end()
})

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`)
})