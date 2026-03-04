import { useState, useReducer } from "react";

import { useFetch } from "./hooks/useFetch";
import { cartReducer } from "./store/cart-reducer";
import { fetchMeals } from "./util/http";

import Header from "./components/Header";
import MealList from "./components/MealList";
import Cart from "./components/modal-components/Cart";
import Modal from "./components/Modal";
import Checkout from "./components/modal-components/Checkout";
import StatusInformation from "./components/modal-components/StatusInformation";
import MealItem from "./components/MealItem";

const currency = "$";

function App() {
  const [cartMealsState, dispatch] = useReducer(cartReducer, []);
  const [modalType, setModalType] = useState(null);

  const { isFetching: mealsFetchState, error: mealsFetchError, fetchedData: meals } = useFetch(fetchMeals, []);

  const totalAmount = cartMealsState
    .reduce((acc, item) => acc + parseFloat(item.price) * Number(item.quantity), 0)
    .toFixed(2);

  const onCheckoutSuccessClose = () => {
    dispatch({ type: "RESET" });
    setModalType(null);
  };

  return (
    <>
      {modalType && (
        <Modal onClose={() => setModalType(null)}>
          {modalType === "cart" && (cartMealsState.length > 0 ? (
            <Cart
              totalAmount={totalAmount}
              cartMeals={cartMealsState}
              onClose={() => setModalType(null)}
              dispatch={dispatch}
              onCheckout={() => setModalType("checkout")}
              currency={currency}
            />):(
            <StatusInformation
              title="Warning!"
              actions={[{ variant: "text-button", onClick: () => setModalType(null), text: "Close" }]}
              divClass="modal-actions"
            >
              <p>You should add meals to the cart first.</p>
            </StatusInformation>
          ))}
          {modalType === "checkout" && cartMealsState.length > 0 && (
            <Checkout
              cartMeals={cartMealsState}
              totalAmount={totalAmount}
              onClose={() => setModalType(null)}
              onSuccess={() => setModalType("status-success")}
            />
          )}
          {modalType === "status-success" && (
            <StatusInformation
              title="Success!"
              actions={[{ variant: "button", onClick: onCheckoutSuccessClose, text: "Okay" }]}
              divClass="modal-actions"
            >
              <p>Your order was submitted successfully.</p>
              <ul>
                {cartMealsState.map(({ name, price, quantity }) => {
                  return <MealItem key={name+price} name={name} price={price} quantity={quantity} currency={currency} />;
                })}
                <li className="cart-item">
                  <p>
                    <b>
                      Total Amount: {currency}
                      {totalAmount}
                    </b>
                  </p>
                </li>
              </ul>
              <p>We will get back to you with more details via email within the next minutes.</p>
            </StatusInformation>
          )}
          
        </Modal>
      )}
      <Header itemCount={cartMealsState.length} onClick={() => setModalType("cart")} />
      <div id="meals">
        {mealsFetchState && !mealsFetchError && <p>Meals are loading... Please wait.</p>}
        {!mealsFetchState && !mealsFetchError && (
          <MealList meals={meals} cartMeals={cartMealsState} dispatch={dispatch} currency={currency} />
        )}
        {mealsFetchError && !mealsFetchState && <p className="error">{mealsFetchError.message}</p>}
      </div>
    </>
  );
}

export default App;
