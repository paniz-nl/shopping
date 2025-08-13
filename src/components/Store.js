import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

//Components
import Product from './shared/Product';

// //Context
// import { ProductContext } from '../context/ProductContextProvider';

// redux
import { fetchProducts } from '../redux/product/productsAction';

//style
import styles from './Store.module.css';

const Store = () => {

    // const products = useContext(ProductContext)
    const dispatch = useDispatch();
    const productsState = useSelector(state => state.productsState)

    useEffect(() => {
        dispatch(fetchProducts())
    },[])

    return (
        <div className={styles.container}>
            {
                productsState.loading ? 
                <p>loading...</p> :
                productsState.error ?
                <h2>Something went wrong</h2> :
                    productsState.products.map(product => <Product
                            key={product.id}
                            productData={product}
                        />)
            }
        </div>
    );
};

export default Store;