import CartActionTypes from "./action-types";

const initialState = {
  products: [],
  productsTotalPrice: 0,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case CartActionTypes.ADD_PRODUCT:
      const productisAlreadyInCart = state.products.some(
        (product) => product.id === action.payload.id
      );

      if (productisAlreadyInCart) {
        return {
          ...state,
          products: state.products.map((product) =>
            product.id === action.payload.id
              ? { ...product, quantity: product.quantity + 1 }
              : product
          ),
        };
      }
      return {
        ...state, products: [...state.products, { ...action.payload, quantity: 1 }],
      };

    case CartActionTypes.REMOVE_ITEM:
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload.id),
      };

    case CartActionTypes.INCREASE_QUANTITY:
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id
            ? { ...product, quantity: product.quantity + 1 }
            : product
        ),
      };

    case CartActionTypes.DECREASE_QUANTITY:
      const product = state.products.find((p) => p.id === action.payload.id);
      if (product.quantity === 1) {
        return {
          ...state,
          products: state.products.filter((product) => product.id !== action.payload.id),
        };
      }
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id && product.quantity > 1
            ? { ...product, quantity: product.quantity - 1 }
            : product
        ),
      };
    default:
      return state;
  }
}

export default cartReducer;