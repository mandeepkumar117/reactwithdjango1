import React from "react";
import { items } from "./Data";
// import Button from "react-bootstrap/Button";
// import Card from "react-bootstrap/Card";

const Product = () => {
  return (
    <div className="container" fluid   >
      <div className="row">
        {items.map((product) => {
          return (
            <>
              <div className="col-lg-3 col-sm-6 col-md-6 text-center" style={{marginTop:"20px",marginLeft:"0px"}}>
                <div className="card" style={{ width: "18rem" }}>
                  <img src={product.imgSrc} className="card-img-top" alt="..." />
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>
                    {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
                    <button className="btn btn-primary mx-3">{product.price}{" "}₹</button>
                    <button className="btn btn-warning">Add To Cart</button>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      </div>
    </div>
  );
};

export default Product;
