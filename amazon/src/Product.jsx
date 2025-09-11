import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { cartContext } from './App';

function Product() {
  const [produItem, setProduItem] = useState([]);
  const [searchItem, setSearchItem] = useState([]);
  const { cart, setCart } = useContext(cartContext);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        setProduItem(data);
        setSearchItem(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Update cart count whenever cart changes
  useEffect(() => {
    setCartCount(cart.length);
  }, [cart]);

  const handleSearchChange = (e) => {
    const searchText = e.target.value.toLowerCase();
    const filtered = produItem.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText)
    );
    setSearchItem(filtered);
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    alert("✔ Product Added");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
        <Link to={"/"} className="navbar-brand fw-bold text-dark" href="#">
          Amazon
        </Link>

        <div className="collapse navbar-collapse justify-content-center">
          <input
            type="text"
            placeholder="Search product"
            className="form-control w-75 mx-3"
            onChange={handleSearchChange}
          />
        </div>

        <div className="d-flex">
          <Link to={"/Cart"} className="btn btn-warning">
            🛒 Cart: {cartCount}
          </Link>
        </div>
      </nav>

      {/* Product Listing */}
      <div className="container my-4">
        <div className="row">
          {searchItem.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={product.image || './src/assets/shoe.jpg'}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: '150px', objectFit: 'contain', padding: '10px' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text fw-bold text-success">₹{product.price}</p>
                  <p className="card-text text-muted" style={{ fontSize: '0.9rem' }}>
                    {product.description}
                  </p>

                  <div className="d-flex justify-content-between mb-2">
                    <small className="text-muted">Stock: {product.stock}</small>
                    <small className="text-muted">⭐ {product.rating}</small>
                  </div>

                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Product;
