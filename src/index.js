import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Test  from './Test';
import Header from './Header';
import Sidebar from './Sidebar';
import UseState from './UseState';
import  Counter from './Counter';
import UseStateArray from './UseStateArray';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div>
    <Header />
    <Sidebar/>    
    <Test /> 
     <UseState /> 
    <UseStateArray /> 
    <Counter/>
  </div>
);



reportWebVitals();
