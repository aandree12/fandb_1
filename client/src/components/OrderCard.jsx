import React from 'react';

export default function OrderCard({ order }) {
  return (
    <div className="order-card">
      <div className="order-header">
        <span className="order-id">Заказ #{order.id}</span>
        <span className="order-date">
          {new Date(order.createdAt).toLocaleString('ru-RU')}
        </span>
        <span className="order-total">Сумма: {order.total} ₽</span>
      </div>
      <div className="order-items">
        <h4>Товары в заказе:</h4>
        {order.items.map((item, idx) => (
          <div key={idx} className="order-item">
            <span>{item.name}</span>
            <span>{item.quantity} шт. × {item.price} ₽ = {item.price * item.quantity} ₽</span>
          </div>
        ))}
      </div>
    </div>
  );
}