import React, { useEffect , useState} from 'react';
import utils from '../utils';
import AddMemberComp from './AddNumberComp';
import {useNavigate} from 'react-router-dom'
function MembersList() {
    
    const nav = useNavigate()
    const [members,setMem] = useState([])
    const [bool,setBool] = useState(false)
    // const [perToEdit,toEdit] = useState('')



    useEffect(()=>{
        const fetchData= async()=>{
            const data = await utils.getAll("http://localhost:2000/members")
            setMem(data)
        }
        fetchData()
    },[])

    const toEdit  =(email)=>{
        nav(`/edit/${email}`)
    }

    return (
        <div>
            <table border= '1px'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Subscription type</th>
                        <th>Member since</th>
                        <th>Edit Member</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map((mem, index) => (
                        <tr key={index}>
                            <td>{mem.name}</td>
                            <td>{mem.email}</td>
                            <td>{mem.phone}</td>
                            <td>{mem.member_type}</td>
                            <td>{mem.created_date}</td>
                            {/* <td><button onClick={()=> toEdit(mem.email)}>edit</button></td> */}
                            <td><a href='' onClick={()=> toEdit(mem.email)}>edit</a></td>
                        </tr>
                    ))}
                </tbody>
            </table><br/>
            <button onClick={()=> setBool(!bool)}>add member</button>
        
            {bool && <AddMemberComp/>}
        </div>
    );
    
}

export default MembersList;
