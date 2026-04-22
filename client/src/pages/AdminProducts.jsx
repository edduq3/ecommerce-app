import React, { useEffect, useState } from 'react';
import noImage from '../assets/no-image.svg';

const initialForm = {
    name: '',
    price: '',
    image: '',
    description: '',
};

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const getProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error al cargar productos:', error);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            const url = editingId
                ? `http://localhost:5000/api/products/${editingId}`
                : 'http://localhost:5000/api/products';

            const method = editingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...form,
                    price: Number(form.price),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Ocurrió un error');
                return;
            }

            setMessage(editingId ? 'Producto actualizado correctamente' : 'Producto creado correctamente');
            setForm(initialForm);
            setEditingId(null);
            getProducts();
        } catch (error) {
            setMessage('Error de conexión con el servidor');
        }
    };

    const handleEdit = (product) => {
        setForm({
            name: product.name,
            price: product.price,
            image: product.image,
            description: product.description,
        });
        setEditingId(product._id);
        setMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm('¿Deseas eliminar este producto?');
        if (!confirmDelete) return;

        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'No se pudo eliminar');
                return;
            }

            setMessage('Producto eliminado correctamente');
            getProducts();
        } catch (error) {
            setMessage('Error de conexión con el servidor');
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setForm(initialForm);
        setMessage('');
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Gestión de Productos</h1>
                <p>Aquí se muestra visualmente el CRUD de productos.</p>
            </div>

            <div className="admin-layout">
                <form className="admin-form" onSubmit={handleSubmit}>
                    <h2>{editingId ? 'Editar producto' : 'Crear producto'}</h2>

                    <input
                        type="text"
                        name="name"
                        placeholder="Nombre del producto"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Precio"
                        value={form.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="URL de imagen"
                        value={form.image}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Descripción"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="primary-btn full-width">
                        {editingId ? 'Actualizar producto' : 'Crear producto'}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="secondary-btn full-width"
                            onClick={handleCancelEdit}
                        >
                            Cancelar edición
                        </button>
                    )}

                    {message && <p className="message-text">{message}</p>}
                </form>

                <div className="admin-list">
                    <h2>Lista de productos</h2>

                    {products.length > 0 ? (
                        products.map((product) => (
                            <div key={product._id} className="admin-product-card">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="admin-product-image"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = noImage;
                                    }}
                                />

                                <div className="admin-product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <p className="product-price">S/ {product.price}</p>
                                </div>

                                <div className="admin-product-actions">
                                    <button
                                        type="button"
                                        className="secondary-btn"
                                        onClick={() => handleEdit(product)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        type="button"
                                        className="danger-btn"
                                        onClick={() => handleDelete(product._id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No hay productos registrados.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;