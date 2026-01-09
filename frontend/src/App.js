import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingForm, setBookingForm] = useState({ name: '', date: '', time: '', guests: 1 });

  useEffect(() => {
    axios.get('http://localhost:5000/api/restaurants').then(res => setRestaurants(res.data));
    axios.get('http://localhost:5000/api/orders').then(res => setOrders(res.data));
    axios.get('http://localhost:5000/api/bookings').then(res => setBookings(res.data));
  }, []);

  const addToCart = (item) => setCart([...cart, item]);
  const placeOrder = () => {
    axios.post('http://localhost:5000/api/orders', { items: cart, total: cart.reduce((sum, item) => sum + item.price, 0) })
      .then(res => {
        setOrders([...orders, res.data]);
        setCart([]);
        alert('Order placed!');
      });
  };
  const bookTable = () => {
    axios.post('http://localhost:5000/api/bookings', bookingForm)
      .then(res => {
        setBookings([...bookings, res.data]);
        setBookingForm({ name: '', date: '', time: '', guests: 1 });
        alert('Booking confirmed!');
      });
  };

  return (
    <div className="app">
      <header className="header">
        <h1>FoodieApp</h1>
        <p>Order food or book a table with style!</p>
      </header>
      <nav className="nav">
        <button onClick={() => setSelectedRestaurant(null)}>Home</button>
        <button onClick={() => setSelectedRestaurant('order')}>Order Food</button>
        <button onClick={() => setSelectedRestaurant('book')}>Book Table</button>
        <button onClick={() => setSelectedRestaurant('history')}>History</button>
      </nav>
      <main className="main">
        {!selectedRestaurant && (
          <div className="home">
            <h2>Featured Restaurants</h2>
            {restaurants.map(r => (
              <div key={r.id} className="restaurant-card" onClick={() => setSelectedRestaurant(r)}>
                <h3>{r.name}</h3>
                <p>Click to view menu</p>
              </div>
            ))}
          </div>
        )}
        {selectedRestaurant && selectedRestaurant !== 'order' && selectedRestaurant !== 'book' && selectedRestaurant !== 'history' && (
          <div className="menu">
            <h2>{selectedRestaurant.name} Menu</h2>
            {selectedRestaurant.menu.map(item => (
              <div key={item.id} className="menu-item">
                <span>{item.name} - ${item.price}</span>
                <button onClick={() => addToCart(item)}>Add to Cart</button>
              </div>
            ))}
            <button onClick={() => setSelectedRestaurant('order')}>Go to Cart</button>
          </div>
        )}
        {selectedRestaurant === 'order' && (
          <div className="cart">
            <h2>Your Cart</h2>
            {cart.map((item, idx) => <p key={idx}>{item.name} - ${item.price}</p>)}
            <p>Total: ${cart.reduce((sum, item) => sum + item.price, 0)}</p>
            <button onClick={placeOrder}>Place Order</button>
          </div>
        )}
        {selectedRestaurant === 'book' && (
          <div className="booking">
            <h2>Book a Table</h2>
            <input type="text" placeholder="Name" value={bookingForm.name} onChange={e => setBookingForm({...bookingForm, name: e.target.value})} />
            <input type="date" value={bookingForm.date} onChange={e => setBookingForm({...bookingForm, date: e.target.value})} />
            <input type="time" value={bookingForm.time} onChange={e => setBookingForm({...bookingForm, time: e.target.value})} />
            <input type="number" min="1" value={bookingForm.guests} onChange={e => setBookingForm({...bookingForm, guests: e.target.value})} />
            <button onClick={bookTable}>Book Now</button>
          </div>
        )}
        {selectedRestaurant === 'history' && (
          <div className="history">
            <h2>Order History</h2>
            {orders.map(o => <p key={o.id}>Order #{o.id} - Total: ${o.total}</p>)}
            <h2>Booking History</h2>
            {bookings.map(b => <p key={b.id}>Booking #{b.id} - {b.name} on {b.date} at {b.time}</p>)}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;