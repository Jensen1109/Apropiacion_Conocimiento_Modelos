import express from 'express'
import pqrsRutas from './rutas/pqrsrutas.js'

const app = express()
const port = 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/users', pqrsRutas)

app.listen(port, () => {
console.log(`Servidor corriendo en http://localhost:${port}`)
})