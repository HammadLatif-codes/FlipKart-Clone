import React from 'react'
import Header from '../headers/indexHeaders';
import {Container} from "react-bootstrap";
const Layout = (props) =>{
  return (
    <>
    <Header/>
               {props.children}
    
    </>
  )
}

export default Layout;