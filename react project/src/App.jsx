import React from "react";
import Nav1 from "./components/navbar";
import Product from "./components/product"; 
import {BrowserRouter as Route, Router, Routes } from "react-router-dom";
import productDetail from "./components/productDetail";
import Cart from "./components/Cart";
import SearchItem from "./components/SearchItem";

const App = () => {
  return (
    <>
      <Router>
      <Nav1></Nav1>
      <Routes>
        <Route path="/" element={<Product></Product>}></Route>
        <Route path="/product/:id" element={<productDetail></productDetail>}></Route>
        <Route path="/search.:term" element={<SearchItem></SearchItem>}></Route>
        <Route path="/cart/:id" element={<productDetail></productDetail>}></Route>
      </Routes>      
      </Router>
      
    </>
  );
};
export default App;
