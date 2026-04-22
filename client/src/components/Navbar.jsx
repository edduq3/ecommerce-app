import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useContext(CartContext);
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">E-commerce App</Link>
            </div>

            <div className="navbar-links">
                <Link to="/">Inicio</Link>
                <Link to="/cart">Carrito ({cart.length})</Link>
                <Link to="/admin-products">Productos</Link>

                {!user ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <span className="user-name">Hola, {user.name}</span>
                        <button className="logout-btn" onClick={handleLogout}>
                            Salir
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;