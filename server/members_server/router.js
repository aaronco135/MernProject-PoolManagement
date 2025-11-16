const members_bll = require('./bll')

const express = require("express")

const route = express.Router()


route.get('/',async(req,res)=>{
    try {
        const members = await members_bll.get_Members()
        res.status(200).send(members);
    } catch (error) {
        res.status(500).send(error.message);
    }
})

route.get('/:id',async(req,res)=>{
    try {
        const {id} = req.params
        const member = await members_bll.get_Member(id)
        res.status(200).send(member);
    } catch (error) {
        res.status(500).send(error.message);
    }
})

route.post('/',async(req,res)=>{
    try {
        const member = req.body
        const result = await members_bll.add_Member(member)
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
})

route.put('/:id',async(req,res)=>{
    try {
        const {id} = req.params
        const member = req.body
        const result = await members_bll.update_Member(id,member)
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
})


route.delete('/:id',async(req,res)=>{
    try {
        const {id} = req.params
        const member = await members_bll.delete_Member(id)
        res.status(200).send(member);
    } catch (error) {
        res.status(500).send(error.message);
    }
})



module.exports = route