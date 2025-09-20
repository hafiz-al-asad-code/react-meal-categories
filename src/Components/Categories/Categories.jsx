import React, { use, useState } from "react";
import Category from "../Category/Category";
import "./Categories.css";

const Categories = ({ categoriesPromise }) => {
  const [cartAddedNumber, setCartAddedNumber] = useState(0);
  const [cartedMeals, setCartedMeals] = useState([]);
  const [favouriteCategories, setFavouriteCategories] = useState([]);

  const handleCartAdded = () => {
    const newCartAddedNumber = cartAddedNumber + 1;
    setCartAddedNumber(newCartAddedNumber);
  };

  const handleCartedMeal = (category) => {
    const newCartedMeals = [...cartedMeals, category];
    setCartedMeals(newCartedMeals);
  };

  const handleFavouriteCategory = (category) => {
    const newFavouriteCategory = [...favouriteCategories, category];
    setFavouriteCategories(newFavouriteCategory);
  };

  const categoriesData = use(categoriesPromise);
  const categories = categoriesData.categories;

  return (
    <div>
      <h3>
        Favourite Category: {favouriteCategories.length}{" "}
        {
          <ol className="favouriteCategoriesContainer">
            {favouriteCategories.map((favouriteCategory) => (
              <li>{favouriteCategory.strCategory}</li>
            ))}
          </ol>
        }
      </h3>
      <h3>Cart: {cartAddedNumber}</h3>
      <h3>Carted Meal: </h3>
      <div className="cartedMealContainer">
        {cartedMeals.map((cartedMeal) => (
          <div className="cartedMealCard">
            <img src={cartedMeal.strCategoryThumb} alt="" />
            <span>{cartedMeal.strCategory}</span>
          </div>
        ))}
      </div>
      <h3>All Categories are here: {categories.length}</h3>
      <div className="categories">
        {categories.map((category) => (
          <Category
            category={category}
            handleCartAdded={handleCartAdded}
            handleCartedMeal={handleCartedMeal}
            handleFavouriteCategory={handleFavouriteCategory}
          ></Category>
        ))}
      </div>
    </div>
  );
};

export default Categories;
