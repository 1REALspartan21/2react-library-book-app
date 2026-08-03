import React from "react";
import { data } from "../data";
import IBook from "./UI/IBook";

const Discounted = () => {
  return (
    <section id="recent">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Discounted <span className="purple">Books</span>
          </h2>
          <div className="books">
            {data
              .filter((book) => book.salePrice > 0)
              .slice(0, 8)
              .map((book) => (
                <IBook book={book} key={book.id} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discounted;
