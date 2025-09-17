import './App.css';
import NavBar from './components/NavBar';
import Home from './pages/Home/Home';
import Product from './Product';
import CartPage from './cart/Cart';
import CheckoutPage from './CheckoutPage';
import Login from './pages/Login/Login';
import Register from './Register';
import PrivateRoute from './routes/PrivateRoute';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth-context';
import SearchResults from './SearchResults';
import Profile from './Profile';
import PaymentPage from './PaymentPage';


function App() {
  return (
    <AuthProvider>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Home route */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          {/* Search route */}
          <Route
            path="/search"
            element={
              <PrivateRoute>
                <SearchResults />
              </PrivateRoute>
            }
          />

          {/* Product details */}
          <Route
            path="/product/:id"
            element={
              <PrivateRoute>
                <Product />
              </PrivateRoute>
            }
          />

          {/* Cart and Checkout */}
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <CartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <CheckoutPage />
              </PrivateRoute>
              
            }
          />
          <Route path="/payment" element={<PaymentPage />} />
          

          {/* Profile page */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
