import './App.css';
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from'./Components/About';
import NoteState from './context/notes/NoteState';
import SignUp from './Components/SignUp';
import Login from './Components/Login';
// import NoteState from './context/notes/NoteState'?

function App() {
  return (
    <div >
      
    <NoteState>
      <BrowserRouter basename='/'>
      <Navbar/>
        <Routes>
          <Route exact path = "/" element = {<Home/>} />
          <Route exact path = "/About"element = {<About/>}/>
          <Route exact path = "/signup" element = {<SignUp/>}/>
          <Route exact path = "/login" element = {<Login/>}/>
        </Routes>
      </BrowserRouter>
    </NoteState>
    </div>
  );
}

export default App;
