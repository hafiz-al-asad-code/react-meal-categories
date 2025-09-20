import React, { useState } from "react";
import "./Category.css";

const Category = ({
  category,
  handleCartAdded,
  handleCartedMeal,
  handleFavouriteCategory,
}) => {
  const [cartBtn, setCartBtn] = useState(false);
  const [heartIcon, setHeartIcon] = useState(false);

  const handleCartBtn = (category, cartBtn) => {
    if (cartBtn) {
      setCartBtn(false);
    } else {
      setCartBtn(true);
    }

    handleCartAdded();
    handleCartedMeal(category);
  };

  const handleHeartIcon = () => {
    setHeartIcon(!heartIcon);
  };

  return (
    <div className={`category ${cartBtn && "category-bg"}`}>
      <img src={category.strCategoryThumb} alt="" />
      <h3>Category: {category.strCategory}</h3>
      <h3 className="category-description">
        Category Description: {category.strCategoryDescription}
      </h3>
      <button
        onClick={() => {
          handleCartBtn(category, cartBtn);
        }}
      >
        {cartBtn ? "Added To Cart" : "Add To Cart"}
      </button>
      <button
        onClick={() => {
          handleFavouriteCategory(category);
          handleHeartIcon();
        }}
      >
        Favourite
      </button>
      <>
        {heartIcon ? (
          <i class="fa-solid fa-heart" style={{ color: "#ff0000" }}></i>
        ) : (
          <i class="fa-regular fa-heart"></i>
        )}
      </>
    </div>
  );
};

export default Category;
