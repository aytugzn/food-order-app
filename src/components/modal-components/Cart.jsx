import MealItem from "../MealItem";
import ModalButtons from "../ModalButtons";

const Cart = ({ cartMeals = [], onClose = () => {}, onCheckout = () => {}, dispatch = () => {}, totalAmount, currency }) => {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <ul>
        {cartMeals.map(({ name, price, quantity }) => {
          price = parseFloat(price);
          quantity = Number(quantity);

          return (
            <MealItem key={name+price} name={name} price={price} quantity={quantity} currency={currency} >
              <div className="cart-item-actions">
                <button onClick={() => dispatch({ type: "DECREASE", payload: { name, price: parseFloat(price) } })}>
                  -
                </button>
                <label>{quantity}</label>
                <button onClick={() => dispatch({ type: "INCREASE", payload: { name, price: parseFloat(price) } })}>
                  +
                </button>
              </div>
            </MealItem>
          );
        })}
      </ul>
      <p className="cart-total">{currency}{totalAmount}</p>
      <ModalButtons
        actions={[
          { variant: "text-button", onClick: onClose, text: "Close" },
          { variant: "button", onClick: onCheckout, text: "Go to Checkout" },
        ]}
        divClass={"modal-actions"}
      />
    </div>
  );
};

export default Cart;
