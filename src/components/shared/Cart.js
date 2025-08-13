import React, { useContext } from 'react';
import { useDispatch } from 'react-redux';

// //context
// import { CartContext } from '../../context/CartContextProvider';

//function
import { shorten } from '../../helper/functions';

//icon
import trashIcon from "../../assests/icon/trash.svg";

//style
import styles from "./Cart.module.css";

//actions
import { decrease, removeItem, increase } from '../../redux/cart/cartAction';

const Cart = (props) => {

    // const { dispatch } = useContext(CartContext);
    const dispatch = useDispatch()
    const { image, title, quantity, price} = props.data;

    return (
        <div className={styles.container}>
            <img className={styles.productImage} src={image} alt="product" />
            <div className={styles.data}>
                <h3>{shorten(title)}</h3>
                <p>{price} $</p>
            </div>
            <div>
                <span className={styles.quantity}>{quantity}</span>
            </div>
            <div className={styles.buttonContainer}>
                {
                    quantity > 1 ?
                    <button onClick={() => dispatch(decrease(props.data))}>-</button> :
                    <button onClick={() => dispatch(removeItem(props.data))}><img src={trashIcon} alt="trash" /></button> 
                }
                <button onClick={() => dispatch(increase(props.data))}>+</button>
            </div>
        </div>
    );
};

export default Cart;