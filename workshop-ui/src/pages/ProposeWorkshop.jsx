import React, { useState } from 'react';

function ProposeWorkshop() {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Workshop "${formData.title}" proposed for ${formData.date}!`);
        setFormData({ title: '', date: '', description: '' });
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Propose Workshop</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="text"
                    name="title"
                    placeholder="Workshop Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    style={styles.textarea}
                />
                <button type="submit" style={styles.button}>
                    Submit
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: {
        padding: '2rem',
        maxWidth: '600px',
        margin: 'auto',
        fontFamily: 'sans-serif'
    },
    heading: {
        fontSize: '24px',
        marginBottom: '1.5rem'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },
    input: {
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ccc'
    },
    textarea: {
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        minHeight: '100px'
    },
    button: {
        padding: '10px',
        backgroundColor: '#1a1a2e',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    }
};

export default ProposeWorkshop;