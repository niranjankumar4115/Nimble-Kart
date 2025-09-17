import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [orderValue, setOrderValue] = useState(0);
  const navigate = useNavigate();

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

  if (cartItems.length === 0) return <p>Your cart is empty.</p>;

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
                >-</button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => updateQuantity(item.id, 1)}
                >+</button>
              </div>
            </div>
            <div><strong>${(item.price * item.quantity).toFixed(2)}</strong></div>
          </li>
        ))}
      </ul>
      <h4>Total: ${orderValue.toFixed(2)}</h4>

      <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
        Proceed to Checkout
      </button>
    </>
  );
}

export default CartPage;
