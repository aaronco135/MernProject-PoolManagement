import React,{useEffect,useState} from 'react';
import utils from '../utils'

function MembersDues() {
    

    const [members,setMem]=useState([])
    const [total,setTotal] = useState(0)
    useEffect(() => {
        const getDues = async () => {
            try {
                const dues = await utils.getAll(`http://localhost:2002/dues`);
                setMem(dues)

                let sum =0
                dues.forEach(member => {
                    sum+=member.due
                });

                // const sum = dues.reduce((acc,member)=> acc+ member.due,0)
               
                setTotal(sum);
            } catch (err) {
                console.error("Error fetching dues:", err);
            }
        };
        getDues();
    }, []);

    return (
        <div>
             <table border= '1px'>
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>due</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map((mem, index) => (
                        <tr key={index}>
                            <td>{mem.email}</td>
                            <td>{mem.due}</td>
                        </tr>
                    ))}
                </tbody>
            </table><br/>
            <h4>Total: {total}</h4>
        </div>
    );
}

export default MembersDues;
