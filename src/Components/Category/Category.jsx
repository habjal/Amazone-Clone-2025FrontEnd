import React from "react";
import { categoryInfos } from "./CatagoryFullinfos";
import CategoryCard from "./CategoryCard";
import classes from"./Category.module.css";

function Category() {
  return (
    <section className={classes.category_container}>
      {categoryInfos.map((infos) => (
        <CategoryCard key={infos.name} data={infos} />
      ))}
    </section>
  );
}

export default Category;
