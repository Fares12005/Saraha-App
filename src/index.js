import express from 'express'
import bootstrap from './app.controller.js'
import dotenv from 'dotenv'
dotenv.config({path:"./src/config/.env"})
const app = express()
const port = process.env.PORT
await bootstrap(app,express)
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))       



