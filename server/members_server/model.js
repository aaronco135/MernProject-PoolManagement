const mongoose = require('mongoose');

const Member_Model = mongoose.Schema({
    name: { required: true, type: String },
    email: { required: true, type: String },
    phone: { required: true, type: String },
    created_date: { required: true,  type: String},
    member_type : { required: true,  type:String }
   
});

const member = mongoose.model("members", Member_Model);

module.exports = member;

