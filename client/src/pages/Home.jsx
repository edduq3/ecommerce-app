import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);

    const getProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error al obtener productos:', error);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Lista de Productos</h1>
                <p>Visualización de productos registrados desde el backend.</p>
            </div>

            <div className="products-grid">
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                ) : (
                    <p>No hay productos registrados.</p>
                )}
            </div>
        </div>
    );
};

export default Home;