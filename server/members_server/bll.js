const members_dal = require('./dal')


const get_Members =()=> members_dal.get_Members()

const get_Member = async (email)=> {
   const member = await members_dal.get_Member(email)
   
   const memberObj = member.toObject();

       const { _id, ...filteredObj } = memberObj;
       return filteredObj;
}

const add_Member=(member)=> members_dal.add_Member(member)

const update_Member=(email,member)=> members_dal.update_Member(email,member)

const delete_Member =(email)=> members_dal.delete_Member(email)

module.exports = {get_Member,get_Members,add_Member,update_Member,delete_Member}