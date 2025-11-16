const express = require('express')
const cors = require('cors')
const router = require('./router')
const app = express()

require('./config')

app.use(express.json())
app.use(cors())
app.use('/limitedMember', router)

app.listen(2001,()=>{
    console.log(`member Action  server on ${2001}`)
})