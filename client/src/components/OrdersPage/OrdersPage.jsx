import React, { useState, useEffect } from 'react';
import './OrdersPage.scss';
import { api } from '../../api';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await api.getOrders();
      setOrders(data);
    } catch (err) {
      console.error('Ошибка загрузки заказов:', err);
      // Не показываем alert при первой загрузке, если заказов еще нет
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <div className="brand">Online Store</div>
          <nav>
            <a href="/products">Товары</a>
            <a href="/orders" className="active">Заказы</a>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="toolbar">
            <h1 className="title">Заказы</h1>
          </div>

          {loading ? (
            <div className="empty">Загрузка...</div>
          ) : orders.length === 0 ? (
            <div className="empty">
              <p>Заказов пока нет</p>
              <p className="hint">Создайте заказ через Swagger: <a href="http://localhost:3000/api-docs" target="_blank" rel="noopener noreferrer">http://localhost:3000/api-docs</a></p>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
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
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">© {new Date().getFullYear()} Online Store</div>
      </footer>
    </div>
  );
}