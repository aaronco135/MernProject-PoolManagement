const model = require('./model')


const get_Members = async ()=>  {

    const members = await model.find({})
    return members
}

const get_Member =(email)=> model.findOne({email : email})

const add_Member=(member)=> model.create(member)

const update_Member=(email,member)=> model.updateOne({email : email},member)

const delete_Member =(email)=> model.deleteOne({email:email})

module.exports = {get_Member,get_Members,add_Member,update_Member,delete_Member}

