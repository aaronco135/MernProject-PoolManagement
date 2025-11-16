const express = require('express')
const cors = require('cors')
const router = require('./router')
const app = express()

require('./config')

app.use(express.json())
app.use(cors())
app.use('/members', router)

app.listen(2000,()=>{
    console.log(`member server on ${2000}`)
})