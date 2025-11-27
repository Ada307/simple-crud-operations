import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ItemList() {
    const [items, setItems] = useState([]);
    const [name, setName] = useState('');

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await axios.get('http://localhost:5000/items', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setItems(res.data);
        } catch (err) {
            alert('Failed to fetch items');
        }
    };

    const addItem = async () => {
        try {
            const res = await axios.post(
                'http://localhost:5000/items',
                { name },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            setItems([...items, res.data]);
            setName('');
        } catch (err) {
            alert('Failed to add item');
        }
    };

    const updateItem = async (id, newName) => {
        try {
            const res = await axios.put(
                `http://localhost:5000/items/${id}`,
                { name: newName },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            setItems(items.map((item) => (item.id === id ? res.data : item)));
        } catch (err) {
            alert('Failed to update item');
        }
    };

    const deleteItem = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/items/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            setItems(items.filter((item) => item.id !== id));
        } catch (err) {
            alert('Failed to delete item');
        }
    };

    return (
        <div>
            <h2>Items</h2>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="New item"
            />
            <button onClick={addItem}>Add Item</button>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.name}{' '}
                        <button
                            onClick={() => {
                                const newName = prompt('New name:', item.name);
                                if (newName) updateItem(item.id, newName);
                            }}
                        >
                            Edit
                        </button>
                        <button onClick={() => deleteItem(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ItemList;