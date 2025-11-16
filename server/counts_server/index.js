const express = require('express')
const cors = require('cors')
const router = require('./router')
const app = express()


app.use(express.json())
app.use(cors())
app.use('/dues', router)

app.listen(2002,()=>{
    console.log(`member count server on ${2002}`)
})