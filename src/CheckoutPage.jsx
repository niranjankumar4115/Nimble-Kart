import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);
  const [orderValue, setOrderValue] = useState(0);
  const [formData, setFormData] = useState({ name: '', address: '', email: '' });
  const [formErrors, setFormErrors] = useState({});
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDateTime, setOrderDateTime] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setOrderValue(total);
  }, []);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function validateForm() {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Email is invalid';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function formatDateTime(dt) {
    return dt.toLocaleString();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    setOrderDateTime(new Date());
    setOrderComplete(true);
  }

  function handleProceedToPay() {
    navigate('/payment', { state: { cartItems, orderValue, formData, orderDateTime } });
  }

  if (orderComplete && orderDateTime) {
    return (
      <div className="container mt-4">
        <div className="card shadow-sm p-4 bg-white text-dark" style={{ maxWidth: 600, margin: 'auto' }}>
          <h2>Order Invoice</h2>
          <p><strong>Order Date & Time:</strong> {formatDateTime(orderDateTime)}</p>
          <p><strong>Customer Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Shipping Address:</strong> {formData.address}</p>

          <table className="table mt-3">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h4 className="text-end">Total Amount: ${orderValue.toFixed(2)}</h4>

          <div className="d-flex justify-content-center mt-4">
            <button className="btn btn-primary btn-lg" onClick={handleProceedToPay}>
              Proceed to Pay
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return <p className="text-center mt-4">Your cart is empty. Add products before checkout.</p>;
  }

  return (
    <div className="container col-md-6 offset-md-3 mt-4 bg-white p-4 rounded shadow-sm text-dark">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
          <div className="invalid-feedback">{formErrors.name}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            className={`form-control ${formErrors.address ? 'is-invalid' : ''}`}
            name="address"
            value={formData.address}
            onChange={handleInputChange}
          />
          <div className="invalid-feedback">{formErrors.address}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
          <div className="invalid-feedback">{formErrors.email}</div>
        </div>

        <h3>Order Summary</h3>
        <ul className="list-group mb-3">
          {cartItems.map(item => (
            <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>{item.title} (x {item.quantity})</div>
              <div>${(item.price * item.quantity).toFixed(2)}</div>
            </li>
          ))}
          <li className="list-group-item d-flex justify-content-between">
            <strong>Total</strong>
            <strong>${orderValue.toFixed(2)}</strong>
          </li>
        </ul>

        <button type="submit" className="btn btn-primary w-100">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
