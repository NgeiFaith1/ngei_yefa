
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import GetProductsComponent from './components/GetProductsComponent';
import AddProductComponent from './components/AddProductComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import NavBarComponent from './components/NavBarComponent';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import MakepaymentComponent from "./components/MakePaymentComponent"

function App() {
  return (
    <BrowserRouter>
    <div className="container-fluid">
        <div className="App">
          <NavBarComponent/>
          <header className="App-header">
            <h1>Yefa Jewellary</h1>
          </header>

          <Routes>
            <Route path='/' element={<GetProductsComponent/>} />
            <Route path='/addproduct' element={<AddProductComponent />} />
            <Route path='/signin' element={<SignInComponent/>} />
            <Route path='signup' element={<SignUpComponent/>} />
            <Route path='/makepayment' element={<MakepaymentComponent/>} />

          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
