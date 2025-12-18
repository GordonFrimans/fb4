import React from 'react';
import './CustomConfirm.css';

function CustomConfirm({ isOpen, title, message, onConfirm, onCancel, type = 'danger' }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
        <div className={`modal-content ${type}`}>
        <div className="modal-header">
        <h3>{title}</h3>
        </div>
        <div className="modal-body">
        <p>{message}</p>
        </div>
        <div className="modal-footer">
        <button onClick={onCancel} className="btn-cancel">
        Отмена
        </button>
        <button onClick={onConfirm} className={`btn-confirm ${type}`}>
        Подтвердить
        </button>
        </div>
        </div>
        </div>
    );
}

export default CustomConfirm;
