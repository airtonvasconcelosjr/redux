// Styles
import { use } from "react";
import * as Styles from "./styles";
import { useSelector } from "react-redux";
import CartItem from "../cart-item/index";
import { AiOutlineClose, AiOutlineShoppingCart } from "react-icons/ai";

const Cart = ({ isVisible, setIsVisible }) => {
  const handleEscapeAreaClick = () => setIsVisible(false);
  const { products } = useSelector((state) => state.cart);

  const totalPrice = products.reduce(
    (acc, product) => acc + product.price * (product.quantity || 1),
    0
  );

  return (
    <Styles.CartContainer isVisible={isVisible}>
      <Styles.CartEscapeArea onClick={handleEscapeAreaClick} />
      <Styles.CartContent>
        <Styles.CartHeader>
          <Styles.CartTitle>Seu Carrinho</Styles.CartTitle>
          <AiOutlineClose size={25} onClick={handleEscapeAreaClick} style={{ cursor: "pointer" }} />
        </Styles.CartHeader>
        {products.length === 0 && (
          <>
            <Styles.EmptyCartMessage>
              Seu carrinho está vazio
            </Styles.EmptyCartMessage>

            <AiOutlineShoppingCart
              size={50}
              style={{
                color: "#aaa",
                marginTop: "20px",
                alignSelf: "center"
              }}
            />
          </>
        )}
        <Styles.CartItems>
          {products.map((product) => (
            <CartItem key={product.id} product={product} />
          ))}
        </Styles.CartItems>
        {totalPrice > 0 && (
          <Styles.CartTotal>Total: R${totalPrice.toFixed(2)}</Styles.CartTotal>
        )}
      </Styles.CartContent>
    </Styles.CartContainer>
  );
};

export default Cart;
