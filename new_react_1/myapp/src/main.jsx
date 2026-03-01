// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


import React from "react";
import ReactDOM from "react-dom/client";

// const element = React.createElement('h1', null, 'Hello, world!');

// const element = <h1>Hello world,,</h1>

// const index =0;



//   const element = (
//   <h1 className="heading" tabIndex={index}>
//     <span className="text"> Hello world ??</span>
//     <img src=" " />
//   </h1>
// );

// ReactDOM.createRoot(document.getElementById('root')).render(element);



//  function  Clock({locale}){
//   return (
//   <h1 className="heading" >
//     <span className="text"> Hello world ?? {new Date().toLocaleTimeString(locale)}</span>
//     <img src=" " />
//   </h1>
// );

//  }
// ReactDOM.createRoot(document.getElementById('root')).render(<Clock locale = "bn-BD" />);
  
// console.log(element);



class Clock extends React.Component {
     print() {
    return (
      <h1 className="heading">
        <span className="text">Hello {new Date().toLocaleTimeString()}</span>
      </h1>
    );
  }
}

const ClockComponent = new Clock();
ReactDOM.render(ClockComponent.print(), document.getElementById("root"));