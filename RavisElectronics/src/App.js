import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getelectronics from './components/Getelectronics';
import MakePayment from './components/MakePayment';
import Addelectronic from './components/Addelectronic';


function App() {
  return (
    <Router>

    <div className="App">
      <header className="App-header">
         <h1 className='text-success bg-mute'>Ravis Electronics - Buy and Repare</h1>
      </header>

      <Routes>
         <Route path='/signup' element={<Signup />} />
         <Route path='/signin' element={<Signin />} />
         <Route path='/addelectronic' element={<Addelectronic />} />
         <Route path='/' element={<Getelectronics />} />
         <Route path='/makepayment' element={<MakePayment />} />
        




      </Routes>
    </div>
    </Router>
  );
}

export default App;
