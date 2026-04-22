import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import noImage from '../assets/no-image.svg';

const ProductCard = ({ product }) => {
    const { addProduct } = useContext(CartContext);

    return (
        <div className="product-card">
            <div className="product-image-box">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = noImage;
                    }}
                />
            </div>

            <div className="product-content">
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <p className="product-price">S/ {product.price}</p>

                <button className="primary-btn" onClick={() => addProduct(product)}>
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
};

export default ProductCard;