import React from 'react';

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-main">
        <span className="product-id">#{product.id}</span>
        <span className="product-name">{product.name}</span>
        <span className="product-category">{product.category}</span>
        <span className="product-price">{product.price} ₽</span>
        <span className="product-stock">В наличии: {product.stock}</span>
      </div>
      <div className="product-description">{product.description}</div>
      <div className="product-actions">
        <button className="btn" onClick={() => onEdit(product)}>
          Редактировать
        </button>
        <button className="btn btn--danger" onClick={() => onDelete(product.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}