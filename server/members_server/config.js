const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://aaronco:s77EBuIalxsLTwBe@cluster0.fw5k8.mongodb.net/membersDB")
.then(()=> console.log("connected to Members List"))

