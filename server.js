import express from 'express'

const rappers = {

  '21 savage': {
    'birthName': 'Shéyaa Bin Abraham-Joseph',
    'birthLocation': 'London, England',
    'age': 33
  },
  'chance the rapper': {
    'birthName': 'Chancelor Johnathan Bennett',
    'birthLocation': 'Chicago, Illinois',
    'age': 33
  },
  'unknown': {
    'birthName': 'unknown',
    'birthLocation': 'unknown',
    'age': 0
  },
}

const PORT = 8000
const app = express()
const __dirname = import.meta.dirname

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
})

app.get('/api/:name', (req, res) => {
  const rapperName = req.params.name.toLowerCase()
  res.json(rappers[rapperName] ? rappers[rapperName] : rappers['unknown'])
})

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`))