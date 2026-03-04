import { memo } from "react";

const MealList = memo(({ meals = [], cartMeals = [], dispatch = () => {}, currency }) => {
  return (
    <>
      {meals &&
        meals.map(({ name, price, description, image }) => {
          const cartMealsFindByName = cartMeals.find((item) => item.name === name);
          return (
            <div className="meal-item" key={image + name}>
              <article>
                <img src={`${import.meta.env.VITE_API_URL}/${image}`} alt={name} />
                <h3>{name}</h3>
                <p className="meal-item-price">{currency + price}</p>
                <p className="meal-item-description">{description}</p>

                {cartMealsFindByName && cartMealsFindByName.quantity > 0 ? (
                  <div className="meal-item-actions">
                    <button
                      className="text-button"
                      onClick={() => dispatch({ type: "DECREASE", payload: { name, price: parseFloat(price) } })}
                    >
                      -
                    </button>
                    <span>{cartMealsFindByName.quantity}</span>
                    <button
                      className="text-button"
                      onClick={() => dispatch({ type: "INCREASE", payload: { name, price: parseFloat(price) } })}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <div className="meal-item-actions">
                    <button
                      className="button"
                      onClick={() => dispatch({ type: "ADD", payload: { name, price: parseFloat(price) } })}
                    >
                      Add
                    </button>
                  </div>
                )}
              </article>
            </div>
          );
        })}
    </>
  );
});

export default MealList;
