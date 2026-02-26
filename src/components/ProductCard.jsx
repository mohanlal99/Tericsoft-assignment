import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img
        src={product.images?.[0]}
        alt={product.title}
        className="product-image"
      />
      <div className="product-content">
        <h2 className="product-title">{product.title}</h2>

        <p className="product-category">Category: {product.category?.name}</p>
        <p className="product-description">{product.description}</p>

        <div className="product-price">
          <del className="old-price">₹ {product.price + 100}</del> ₹ {product.price}
        </div>

        <div className="product-dates">
          <p>Created: {new Date(product.creationAt).toLocaleDateString()}</p>
          <br />
          <p>Updated: {new Date(product.updatedAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
