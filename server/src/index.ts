import express from 'express'

const app = express()

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.listen(3000, '127.0.0.1', () => {
  console.log('Express server running at http://127.0.0.1:3000')
})