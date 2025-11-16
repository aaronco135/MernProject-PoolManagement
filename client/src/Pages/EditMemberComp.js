import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import utils from '../utils';

function EditMembers() {
    const { email } = useParams();
    const [oldMember, setOld] = useState({});
    const [newMember, setNew] = useState({
        name: '',
        email: '',
        phone: '',
        member_type: '',
        created_date: ''
    });

    useEffect(() => {
        const getMem = async (email) => {
            try {
                const member = await utils.getOne(`http://localhost:2000/members/${email}`);
                setOld(member);
                setNew({
                    name: member.name || '',
                    email: member.email || '',
                    phone: member.phone || '',
                    member_type: member.member_type || '',
                    created_date: member.created_date || ''
                });
            } catch (err) {
                console.error("Error fetching member:", err);
            }
        };
        getMem(email);
    }, [email]);

    const keepData = async (e) => {
        e.preventDefault();
        try {
            await utils.update(`http://localhost:2000/members/${newMember.email}`, newMember);
            alert("Member successfully updated!");
        } catch (err) {
            console.error("Error updating member:", err);
            alert("Failed to update member.");
        }
    };

    const deleteMem=async()=>{
        try {
            await utils.deleteOne(`http://localhost:2000/members/${newMember.email}`);
            await utils.deleteOne(`http://localhost:2002/dues/${newMember.email}`);
            await utils.deleteOne(`http://localhost:2001/limitedMember/${newMember.email}`);
            alert("Member successfully deleted!");
        } catch (err) {
            console.error("Error deleting member:", err);
            alert("Failed to delete member.");
        }
    }

    return (
        <div>
            <h3>Edit Member Page</h3>
            <form onSubmit={keepData}>

            Email:
                <input
                    value={newMember.email}
                    onChange={(e) => setNew({ ...newMember, email: e.target.value })}
                    disabled
                /><br/> <br/>
               New Name:
                <input
                    value={newMember.name}
                    onChange={(e) => setNew({ ...newMember, name: e.target.value })}
                />
                <br />
                New Phone:
                <input
                    value={newMember.phone}
                    onChange={(e) => setNew({ ...newMember, phone: e.target.value })}
                />
                <br />
                New Member Type:
                <select
                    value={newMember.member_type}
                    onChange={(e) => setNew({ ...newMember, member_type: e.target.value })}
                >
                    <option value="" disabled>
                        Choose an option...
                    </option>
                    <option value="pool">Pool</option>
                    <option value="pool & gym">Pool & Gym</option>
                </select>
                <br />
                New Date:
                <input
                    type="date"
                    // value={newMember.created_date}
                    onChange={(e) => setNew({ ...newMember, created_date: e.target.value })}
                />
                <br />
                <button type="submit">Save</button>
            </form>

            <button onClick={deleteMem}>delete member</button>
        </div>
    );
}

export default EditMembers;
