const express = require('express')
const db = require('./database')
const app = express()

app.use(express.json())
app.use(express.static('.'))

app.post('/submit', (req, res) => {
  const { name, freeDays } = req.body
  db.prepare('INSERT INTO availability (name, free_days) VALUES (?, ?)').run(name, JSON.stringify(freeDays))
  console.log('Saved:', name, freeDays)
  res.send({ message: 'Saved!' })
})

app.get('/results', (req, res) => {
  const rows = db.prepare('SELECT * FROM availability').all()
  res.send(rows)
})

app.get('/overlap', (req, res) => {
  const rows = db.prepare('SELECT * FROM availability').all()
  
  if (rows.length === 0) {
    return res.send({ overlap: [] })
  }

  const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  
  const overlap = allDays.filter(day => {
    return rows.every(row => {
      const freeDays = JSON.parse(row.free_days)
      return freeDays.includes(day)
    })
  })

  res.send({ overlap })
})

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000')
})
