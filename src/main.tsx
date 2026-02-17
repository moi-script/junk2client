import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.tsx';
import {About} from './pages/About.tsx';
import {Contact} from './pages/Contact.tsx';
import {Features }from './pages/Features.tsx';
import {Pricing} from './pages/Pricing.tsx';
import {GetStarted} from './pages/GetStarted.tsx';
import Login from './pages/Login.tsx'; // Import Login component
import Register from './pages/Register.tsx'; // Import Register component

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>,
);