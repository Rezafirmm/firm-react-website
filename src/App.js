import './App.css';
import React from 'react';
import{BrowserRouter as Router,Routes, Route} from 'react-router-dom';
import Navbar from './component/Navbar';
import Home from './component/pages/Home';
import Product from './component/pages/Product';
import Services from './component/pages/Services';
import Signup from './component/pages/Signup';
function App() {
  return (
    <>
    <Router>
      < Navbar/>
     <Routes> 
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path='/services' element={<Services />} />
        <Route path='/sign-up' element={<Signup />} />
     </Routes>
    </Router>
    </>
  );

}

export default App;
