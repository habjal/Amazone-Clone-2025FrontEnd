import React from "react";
import LayOut from "../../Components/LayOut/LayOut.jsx";
import Carousel from "../../Components/Carousel/CarouselEffect.jsx";
import Category from "../../Components/Category/Category.jsx";
import Product from "../../Components/Product/Product.jsx";

// Comment Code
function Landing() {
  return (
    <LayOut>
        <Carousel />
        <Category />
        <Product />
    </LayOut>
  );
}

export default Landing;
