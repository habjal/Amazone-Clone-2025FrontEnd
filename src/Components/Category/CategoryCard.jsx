import React from "react";
import classes from"./Category.module.css";
import { Link } from "react-router-dom";

// Comment Code
function CategoryCard({ data }) {
  console.log(data); // x16 { title: 'Jewelery', name: 'jewelery', imgLink: 'https://m.media-amazon.com/images/I/71r7e...' }
  return (
    <div className={classes.category}>
      <Link to={`/category/${data.name}`}>
        <span>
          <h2>{data?.title}</h2>
        </span>
        <img src={data?.imgLink} alt="" />
        <p>shop now</p>
      </Link>
    </div>
  );
}

export default CategoryCard;
