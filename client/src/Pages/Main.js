import React from 'react';
import { useNavigate } from 'react-router-dom';

function Main() {
    const nav = useNavigate();

    const goToMembersList = () => {
        nav('/members');
    };

    const goToMembersDues = () => {
        nav('/dues');
    };

    const goToMembersEntries = () => {
        nav('/actionsRemaining');
    };

    return (
        <div>
            <h3>Main Page</h3>
            <button onClick={goToMembersList}>Members list</button>
            <button onClick={goToMembersDues}>Members dues</button>
            <button onClick={goToMembersEntries}>Members entries</button>
        </div>
    );
}

export default Main;
