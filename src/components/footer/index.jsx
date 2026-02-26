import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";

// Styles
import * as Styles from "./styles"; 

function Footer() {
  const { products } = useSelector((state) => state.cart);

  const totalPrice = products.reduce(
    (acc, product) => acc + product.price * (product.quantity || 1),
    0
  );

  return (
    <Styles.Container>
      <p>Valor total de itens no carrinho: R${totalPrice.toFixed(2)}</p>
    </Styles.Container>
  );
}

export default Footer;
