import React, { useState, useEffect } from 'react';
import utils from '../utils';

function AddMemberComp() {
  const [newMember, setNew] = useState({
    name: '',
    email: '',
    phone: '',
    member_type: '',
    created_date: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const currentDate = new Date().toISOString().split('T')[0]; // Format YYYY-MM-DD
    setNew(prevState => ({ ...prevState, created_date: currentDate }));
  }, []);

  const keepData = async (e) => {
    e.preventDefault();
    
    try {
      await utils.add("http://localhost:2000/members", newMember);
      await utils.add("http://localhost:2001/limitedMember", { email: newMember.email, entry_number: 1 });

      if (newMember.member_type === 'pool') {
        await utils.add("http://localhost:2002/dues", { email: newMember.email, due: 300 });
      } else if (newMember.member_type === 'pool & gym') {
        await utils.add("http://localhost:2002/dues", { email: newMember.email, due: 450 });
      }

      setMessage('Member successfully added!');
    } catch (err) {
      console.log(err);
      setMessage('Failed to add member. Please try again.');
    }
  };

  return (
    <div>
      <h3>Add Member</h3>
      <form onSubmit={keepData}>
        Name:
        <input
          value={newMember.name}
          onChange={(e) => setNew({ ...newMember, name: e.target.value })}
        />
        <br />
        Email:
        <input
          value={newMember.email}
          onChange={(e) => setNew({ ...newMember, email: e.target.value })}
        />
        <br />
        Phone:
        <input
          value={newMember.phone}
          onChange={(e) => setNew({ ...newMember, phone: e.target.value })}
        />
        <br />
        Member Type:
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
        Date:
        <input
          type="date"
          value={newMember.created_date}
          readOnly
        />
        <br />
        <button type="submit">Save</button>
      </form>
      {message && <p style={{ color: message === 'Member successfully added!' ? 'green' : 'red' }}>{message}</p>}
    </div>
  );
}

export default AddMemberComp;
