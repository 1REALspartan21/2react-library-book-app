import "./App.css";
import Footer from "./components/Footer.jsx";
import React, { useState, useEffect } from "react";
import Nav from "./components/Nav.jsx";
import {
  BrowserRouter as Router,
  Route,
  useLocation,
  useHistory,
} from "react-router-dom";
import Home from "./pages/Home.jsx";
import MBooks from "./pages/MBooks.jsx";
import { data } from "./data.js";
import BookInfo from "./pages/BookInfo.jsx";
import Cart from "./pages/Cart.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  const history = useHistory();

  useEffect(() => {
    if (history.action === "PUSH") {
      window.scrollTo(0, 0);
    }
  }, [pathname, history.action]);

  return null;
}

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart([...cart, { ...book, quantity: 1 }]);
  }

  function changeQuantity(book, quantity) {
    setCart(
      cart.map((item) =>
        item.id === book.id
          ? {
              ...item,
              quantity: +quantity,
            }
          : item,
      ),
    );
  }

  function removeItem(item) {
    setCart([cart.filter((book) => book.id !== item.id)]);
    console.log("removeItem", item);
  }

  function numberOfItems() {
    let counter = 0;
    cart.forEach((item) => {
      counter += item.quantity;
    });
    return counter;
  }

  useEffect(() => {
    console.log(cart);
  }, [cart]);

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Nav numberOfItems={numberOfItems()} />
        <Route path="/" exact component={Home} />
        <Route path="/books" exact render={() => <MBooks books={data} />} />
        <Route
          path="/books/:id"
          render={() => (
            <BookInfo books={data} addToCart={addToCart} cart={cart} />
          )}
        />
        <Route
          path="/cart"
          render={() => (
            <Cart
              books={data}
              cart={cart}
              changeQuantity={changeQuantity}
              removeItem={removeItem}
            />
          )}
        />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
