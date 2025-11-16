const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://aaronco:s77EBuIalxsLTwBe@cluster0.fw5k8.mongodb.net/limitedMemberDB")
.then(()=> console.log("connected to Members limit action"))

