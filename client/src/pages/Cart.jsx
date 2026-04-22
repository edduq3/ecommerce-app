import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import noImage from '../assets/no-image.svg';

const Cart = () => {
    const { cart, removeProduct } = useContext(CartContext);

    const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Carrito de Compras</h1>
                <p>Aquí se muestran los productos agregados mediante CartContext.</p>
            </div>

            {cart.length === 0 ? (
                <div className="empty-state">
                    <h3>Tu carrito está vacío</h3>
                    <p>Agrega productos desde la página principal para visualizarlos aquí.</p>
                </div>
            ) : (
                <>
                    <div className="cart-grid">
                        {cart.map((product, index) => (
                            <div key={index} className="cart-card">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="cart-image"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = noImage;
                                    }}
                                />

                                <div className="cart-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <p className="product-price">S/ {product.price}</p>

                                    <button
                                        className="danger-btn"
                                        onClick={() => removeProduct(index)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="total-box">
                        <h3>Total: S/ {total}</h3>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;