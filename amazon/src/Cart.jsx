import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { cartContext } from './App';

const Cart = () => {
  const { cart } = useContext(cartContext);

  return (
    <>
      <Link to={"/"} className="navbar-brand fw-bold text-dark" href="#">
        Amazon
      </Link>

      <div className="container my-5">
        <div className="row">
          {/* Left - Shipping Details */}
          <div className="col-md-7">
            <h3>Shipping Information</h3>
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="John Doe" />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <input type="text" className="form-control" placeholder="123 Main St" />
              </div>

              <div className="mb-3">
                <label className="form-label">City</label>
                <input type="text" className="form-control" placeholder="New York" />
              </div>

              <div className="mb-3 row">
                <div className="col">
                  <label className="form-label">State</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col">
                  <label className="form-label">ZIP Code</label>
                  <input type="text" className="form-control" />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input type="text" className="form-control" />
              </div>

              <button type="submit" className="btn btn-primary">
                Continue
              </button>
            </form>
          </div>

          {/* Right - Cart Summary */}
          <div className="col-md-5">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">Order Summary</h5>

              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map((item, index) => (
                  <div
                    className="d-flex mb-3 border-bottom pb-3"
                    key={index}
                  >
                    <img
                      src={item.image || './src/assets/shoe.jpg'}
                      alt={item.name}
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      className="me-3"
                    />

                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.name}</h6>
                      <p className="text-muted mb-1" style={{ fontSize: '14px' }}>
                        Estimated delivery: <strong>Thu, Sep 12</strong>
                      </p>
                      <p className="mb-0">
                        Quantity: <strong>1</strong>
                      </p>
                    </div>

                    <div className="text-end">
                      <p className="mb-0">
                        <strong>₹{item.price}</strong>
                      </p>
                    </div>
                  </div>
                ))
              )}

              {/* Total */}
              <div className="d-flex justify-content-between mt-3 border-top pt-3">
                <strong>Total:</strong>
                <strong>
                  ₹
                  {cart.reduce((total, item) => total + Number(item.price), 0).toFixed(2)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
