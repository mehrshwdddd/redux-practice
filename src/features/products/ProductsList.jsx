import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from './productsSlice';

const ProductList = () =>{
    const dispatch = useDispatch();
    const products = useSelector((state)=>state.products.items);
    const status = useSelector((state)=>state.products.status);
    useEffect(() => {
        dispatch(fetchProducts());
      }, [dispatch]);
    
      if (status === 'loading') return <p>Loading...</p>;
      if (status === 'failed') return <p>Error loading products.</p>;

      return (
          <div>
              <h1>Products</h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {products.map((product) => (
                  <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', width: '200px' }}>
                    <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px' }} />
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                  </div>
                ))}
              </div>
            </div>
      )
}

export default ProductList;