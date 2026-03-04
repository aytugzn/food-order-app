const MealItem = ({ name, quantity, price, currency, children }) => {
  return (
    <li className="cart-item">
      <p>
        {name} - {quantity} x {currency}
        {price}
      </p>
      {children}
    </li>
  );
};

export default MealItem;
