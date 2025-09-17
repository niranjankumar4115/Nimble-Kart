import { useEffect, useState } from 'react';

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [orderValue, setOrderValue] = useState(0);
  const [isCheckout, setIsCheckout] = useState(false);
  const [formData, setFormData] = useState({ name: '', address: '', email: '' });
  const [formErrors, setFormErrors] = useState({});
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setOrderValue(total);
  }, []);

  function updateQuantity(id, delta) {
    let updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0);

    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));

    const total = updatedCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setOrderValue(total);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function validateForm() {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    // Simulate order processing delay
    setTimeout(() => {
      setOrderComplete(true);
      setCartItems([]);
      localStorage.removeItem('cart');
      setOrderValue(0);
      setIsCheckout(false);
    }, 1000);
  }

  if (orderComplete)
    return (
      <div className="text-center mt-5">
        <h2>Thank you for your order!</h2>
        <p>We will process and ship your products soon.</p>
      </div>
    );

  if (cartItems.length === 0)
    return (
      <p>Your cart is empty.</p>
    );

  return (
    <>
      <h2>Your Cart</h2>
      <ul className="list-group mb-3">
        {cartItems.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h5>{item.title}</h5>
              <p>${item.price.toFixed(2)} x {item.quantity}</p>
              <div>
                <button
                  className="btn btn-secondary btn-sm me-2"
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  -
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div><strong>${(item.price * item.quantity).toFixed(2)}</strong></div>
          </li>
        ))}
      </ul>
      <h4>Total: ${orderValue.toFixed(2)}</h4>

      {!isCheckout && (
        <button className="btn btn-success" onClick={() => setIsCheckout(true)}>
          Proceed to Checkout
        </button>
      )}

      {isCheckout && (
        <form onSubmit={handleCheckoutSubmit} className="mt-4">
          <h3>Shipping Details</h3>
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
          <button className="btn btn-success" type="submit">
            Submit Order
          </button>
          <button
            className="btn btn-secondary ms-2"
            type="button"
            onClick={() => setIsCheckout(false)}
          >
            Cancel
          </button>
        </form>
      )}
    </>
  );
}

export default CartPage;
