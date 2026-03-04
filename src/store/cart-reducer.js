export const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      const exists = state.find((item) => item.name === action.payload.name);
      if (exists) {
        return state.map((item) =>
          item.name === action.payload.name && parseFloat(item.price) === action.payload.price
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...state, { ...action.payload, quantity: 1 }];
      }

    case "INCREASE":
      return state.map((item) =>
        item.name === action.payload.name && parseFloat(item.price) === action.payload.price
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

    case "DECREASE":
      const existingItem = state.find(
        (item) => item.name === action.payload.name && parseFloat(item.price) === action.payload.price,
      );
      if (existingItem.quantity <= 1) {
        return state.filter((item) => item.name !== action.payload.name);
      } else {
        return state.map((item) =>
          item.name === action.payload.name && parseFloat(item.price) === action.payload.price
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
      }

    case "RESET":
      return [];

    default:
      return state;
  }
};
