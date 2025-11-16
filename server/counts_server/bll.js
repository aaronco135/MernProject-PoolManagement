const members_dal = require('./dal')


const get_counts =()=> members_dal.get_all_jf()

const get_count = async (email)=> {
    const data = await members_dal.get_all_jf()

    const item = data.find(item=>item.email === email)
    if(item) return item
    else return "error by provided mail"
}
  
const add_count=(count)=> members_dal.save_to_jf(count)

const update_count=(email,newCount)=> members_dal.update_jf(email,newCount)

const delete_count =(email)=> members_dal.delete_from_jf(email)

module.exports = {get_count,get_counts,add_count,update_count,delete_count}