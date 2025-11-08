import logo from './logo.svg';
import React  from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes}  from 'react-router-dom';
import Home from "./Container/Home/home";
import Signin from "./Container/Signin/signIn";
import Signup from "./Container/Signup/signUp";
function App() {
  return (
    <div className="App">
<Router>
<Routes>
       <Route path='/' element={<Home/>} />
       <Route path='/signin' element={<Signin/>} />
       <Route path='/signup'  element={<Signup/>} />
</Routes>
</Router>

</div>



  );
}

export default App;
