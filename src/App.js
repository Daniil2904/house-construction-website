import './App.css';
import Header from './widgets/Header/Header';
import CardsPage from './pages/CardsPage/CardsPage';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainPage from './pages/MainPage/MainPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import {Provider} from 'react-redux'
import store from './store/redux-store';
import CardByID from './pages/CardByID/CardByID';
import RegistrationPage from './pages/RegistrationPage/RegistrationPage';
import LoginPage from './pages/LoginPage/LoginPage'

function App() {
  return (
    <div className='App'>
      <Provider store={store}>    
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path='/' element={<MainPage />} />
            <Route path='/cards' element={<CardsPage />} />
            <Route path='/cards/:id' element={<CardByID />}/>
            <Route path='/register' element={<RegistrationPage />}/>
            <Route path='/login' element={<LoginPage />}/>
            <Route path='*' element={<NotFoundPage/>}/>
          </Routes>
        </BrowserRouter>
      </Provider>  
    </div>
  );
}

export default App;
