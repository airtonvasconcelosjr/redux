import UserActionTypes from "./action-types";

const initialState = {
    isLoggedIn: false,
}
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case UserActionTypes.LOGIN:
      return {isLoggedIn: true };
    case UserActionTypes.LOGOUT:
      return {isLoggedIn: false };
    default:
      return state;
  }
};

export default userReducer;