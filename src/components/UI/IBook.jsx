import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating.jsx";
import Price from "./Price.jsx";

const IBook = ({ book }) => {
  const currentScrollY = typeof window !== "undefined" ? window.scrollY : 0;
  const savedId = `book-${book.id}`;

  const [img, setImg] = useState();

  const mountedRef = useRef(true);

  useEffect(() => {
    const image = new Image();
    image.src = book.url;
    image.onload = () => {
      setTimeout(() => {
        if (mountedRef.current)
        setImg(image);
      }, 300);
    };
    return () => {
      mountedRef.current = false;
    }
  });

  return (
    <div className="book" id={savedId}>
      {img ? (
        <>
          <Link
            to={{
              pathname: `/books/${book.id}`,
              state: { fromBooksY: currentScrollY, savedId },
            }}
          >
            <figure className="book__img--wrapper">
              <img
                src={img.src}
                alt={book.title}
                className="book__img"
              />
            </figure>
          </Link>
          <div className="book__title">
            <Link
              to={{
                pathname: `/books/${book.id}`,
                state: { fromBooksY: currentScrollY, savedId },
              }}
              className="book__title--link"
            >
              {book.title}
            </Link>
          </div>
          <Rating rating={book.rating} />
          <Price
            salePrice={book.salePrice}
            originalPrice={book.originalPrice}
          />{" "}
        </>
      ) : (
        <>
          <div className="book__img--skeleton"></div>
          <div className="skeleton book__title--skeleton"></div>
          <div className="skeleton book__rating--skeleton"></div>
          <div className="skeleton book__price--skeleton"></div>
        </>
      )}
    </div>
  );
};

export default IBook;
