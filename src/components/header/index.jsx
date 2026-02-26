import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser, loginUser } from "../../redux/user/actions";

// Components
import Cart from "../cart/index";

// Styles
import * as Styles from "./styles";

function Header() {
  const [cartIsVisible, setCartIsVisible] = useState(false);

  const { isLoggedIn } = useSelector((state) => state.user);
  const { products } = useSelector((state) => state.cart);

  const totalItems = useMemo(() => {
    return products.reduce(
      (acc, product) => acc + (product.quantity || 1),
      0
    );
  }, [products]);

  const dispatch = useDispatch();

  const handleCartClick = () => {
    setCartIsVisible(true);
  };

  const handleLoginClick = () => {
    dispatch(loginUser());
  };

  const handleLogoutClick = () => {
    dispatch(logoutUser());
  };

  return (
    <Styles.Container>
      <Styles.Logo>Redux Shopping</Styles.Logo>
      <Styles.Buttons>
        {isLoggedIn ? (
          <div onClick={handleLogoutClick}>Logout</div>
        ) : (
          <div onClick={handleLoginClick}>Login</div>
        )}
        <div onClick={handleCartClick}>Carrinho ({totalItems})</div>
      </Styles.Buttons>

      <Cart isVisible={cartIsVisible} setIsVisible={setCartIsVisible} />
    </Styles.Container>
  );
}

export default Header;
