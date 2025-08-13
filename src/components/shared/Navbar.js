import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

// //context
// import { CartContext } from '../../context/CartContextProvider';

//icon
import shopIcon from "../../assests/icon/shop.svg";

//style
import styles from "./Navbar.module.css";

const Navbar = () => {

    // const {state} = useContext(CartContext);
    const state = useSelector(state => state.cartState);
    const dispatch = useDispatch()

    return (
        <div className={styles.mainContainer}>
            <div className={styles.container}>
                <Link to="/products" className={styles.productLink}>Products</Link>
                <div className={styles.iconContainer}>
                    <Link to="/cart"><img src={shopIcon} alt="shop" /></Link>
                    <span>{state.itemsCounter}</span>
                </div>
            </div>
        </div>
    );
};

export default Navbar;