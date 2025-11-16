import './App.css';
import { Route, Routes } from 'react-router-dom';
import Main from './Pages/Main';
import MembersAction from './Pages/MembersAction';
import MembersDues from './Pages/MembersDues';
import MembersList from './Pages/MembersList';
import EditMembers from './Pages/EditMemberComp';
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Main/>}> </Route>
        <Route path='/members' element={<MembersList/>}></Route>
        <Route path='/actionsRemaining' element={<MembersAction/>}></Route>
        <Route path='/dues' element={<MembersDues/>}></Route>

        <Route path='/edit/:email'  element={<EditMembers/>}></Route>
      </Routes>
    </div>
  );
}

export default App;
