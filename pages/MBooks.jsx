import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import IBook from "../components/UI/IBook";

const MBooks = ({ books: initialBooks }) => {
  const location = useLocation();
  const [books, setBooks] = useState(initialBooks);

  useEffect(() => {
    const savedId = location.state?.savedId;
    if (savedId) {
      document
        .getElementById(savedId)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [location.state]);

  function filterBooks(filter) {
    console.log(filter);

    if (filter === "LOW_TO_HIGH") {
      setBooks(
        books
          .slice()
          .sort(
            (a, b) =>
              (a.salePrice || a.originalPrice) -
              (b.salePrice || b.originalPrice),
          ),
      );
    }
    if (filter === "HIGH_TO_LOW") {
      setBooks(
        books
          .slice()
          .sort(
            (a, b) =>
              (b.salePrice || b.originalPrice) -
              (a.salePrice || a.originalPrice),
          ),
      );
    }
    if (filter === "RATING") {
      setBooks(books.slice().sort((a, b) => b.rating - a.rating));
    }
    if (filter === "DEFAULT") {
      setBooks(books.slice().sort((a, b) => a.rating - b.rating));
    }
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">
                  {" "}
                  All Books{" "}
                </h2>
                <select
                  id="filter"
                  defaultValue="DEFAULT"
                  onChange={(event) => filterBooks(event.target.value)}
                >
                  <option value="DEFAULT">Default</option>
                  <option value="LOW_TO_HIGH"> Price, Low to High </option>
                  <option value="HIGH_TO_LOW">Price, High to Low </option>
                  <option value="RATING"> Rating </option>
                </select>
              </div>
              <div className="books">
                {books.map((book) => (
                  <IBook book={book} key={book.id} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MBooks;
