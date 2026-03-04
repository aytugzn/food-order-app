import { useActionState } from "react";

import { isEmailValid, isNotEmpty } from "../../util/validation";
import { submitCheckout } from "../../util/http";

import ModalButtons from "../ModalButtons";

const Checkout = ({ totalAmount, onClose = () => {}, onClick = () => {}, cartMeals = [], onSuccess = () => {} }) => {
  const submitCheckoutAction = async (prevCheckoutState, formData) => {
    const data = Object.fromEntries(formData);
    const { ["full-name"]: name, ["email-address"]: email, street, ["postal-code"]: postalCode, city } = data;

    const errors = [];
    const userOrder = {
      order: { customer: { name, email, street, postalCode, city }, items: [cartMeals] },
    };

    if (!isNotEmpty([name, email, street, postalCode, city])) {
      errors.push("You must fill up all the inputs.");
    }
    if (!isEmailValid(email)) {
      errors.push("You must use a valid e-mail adress.");
    }

    if (errors.length > 0) {
      return { errors, enteredValues: { name, email, street, postalCode, city } };
    }
    const orderResponseData = await submitCheckout(userOrder);

    if (orderResponseData?.error) {
      return { errors: orderResponseData.error };
    }
    onSuccess();
    return { errors: null };
  };

  const [formState, formAction, pending] = useActionState(submitCheckoutAction, { errors: null });

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <p>Total Amount: ${totalAmount}</p>
      <form action={formAction}>
        <div className="control">
          <label htmlFor="full-name">Full Name</label>
          <input id='full-name' type="text" name="full-name" defaultValue={formState.enteredValues?.name} />
        </div>
        <div className="control">
          <label htmlFor="email-address">E-Mail Address</label>
          <input id='email-address' type="email" name="email-address" defaultValue={formState.enteredValues?.email} />
        </div>
        <div className="control">
          <label htmlFor="street">Street</label>
          <input id='street' type="text" name="street" defaultValue={formState.enteredValues?.street} />
        </div>
        <div className="control-row">
          <div className="control">
            <label htmlFor="postal-code">Postal Code</label>
            <input id='postal-code' type="text" name="postal-code" defaultValue={formState.enteredValues?.postalCode} />
          </div>
          <div className="control">
            <label htmlFor="city">City</label>
            <input id='city' type="text" name="city" defaultValue={formState.enteredValues?.city} />
          </div>
        </div>
        {formState.errors && (
          <div className="error">
            {formState.errors.map((error) => {
              return <p key={error}>{error}</p>;
            })}
          </div>
        )}

        <ModalButtons
          actions={[
            { variant: "text-button", onClick: onClose, text: "Close", type: "button" },
            { variant: "button", onClick: onClick, text: "Submit Order", type: "submit", status: pending },
          ]}
          divClass={"modal-actions"}
        />
      </form>
    </div>
  );
};

export default Checkout;
