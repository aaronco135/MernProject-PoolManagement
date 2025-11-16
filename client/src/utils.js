import axios from 'axios'

const getAll = async (link) => {

    const { data } = await axios.get(link)
    return data
}
const getOne = async (link, email) => {

    const { data } = await axios.get(link, email)
    return data
}

const add = async (link, obj) => {

    const result = await axios.post(link, obj)
    return result
}

const update = async (link, email, obj) => {

    const result = await axios.put(link, email, obj)
    return result
}

const deleteOne = async (link, email) => {
    const result = await axios.delete(link, email)
    return result
}

export default { getAll, add, getOne, update, deleteOne }

