const action_dal = require('./dal')




const get_Member =  (email)=> action_dal.get_Member_data(email)

const add_Member=(member)=> action_dal.add_Member(member)

const update_Member=(email,member)=> action_dal.update_Member(email,member)

const delete_Member =(email)=> action_dal.delete_Member(email)

module.exports = {get_Member,add_Member,update_Member,delete_Member}