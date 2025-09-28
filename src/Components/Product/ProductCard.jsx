import React, { useContext } from "react";
import classes from "./Product.module.css";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import { Type } from "../../Utility/action.type";
import { DataContext } from "../DataProvider/DataProvider";

// Comment Code
function ProductCard({ product, flex, renderDesc, renderAdd }) {
  const { image, title, id, rating, price, description } = product;

  const [state, dispatch] = useContext(DataContext);

  const addToCart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: { image, title, id, rating, price, description },
    });
  };

  return (
    <div className={`${classes.card_container} ${flex ? classes.product_flexed  : ""}`}>
      <Link to={`/products/${id}`}>
        <img src={image} alt="" className={classes.img_container} />
      </Link>

      <div>
        <h3>{title}</h3>
        {renderDesc && <div style={{ maxwidth: "750px" }}>{description}</div>}
        <div className={classes.rating}>
          {/* rating */}
          {/* rating */}
          {rating && rating.rate && (
            <Rating value={rating.rate} precision={0.1} readOnly />
          )}
          {/* count */}
          {rating && rating.count && <small>{rating.count}</small>}
        </div>
        <div>
          {/* price */}
          <CurrencyFormat amount={price} />
        </div>
      </div>

      {
        renderAdd && <button className={classes.button} onClick={addToCart}>
        add to cart
      </button>
      }
      
    </div>
  );
}

export default ProductCard;
