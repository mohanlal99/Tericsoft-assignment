import { useState } from "react";
import "./App.css";
import { useFetch } from "./hooks/useFetch";
import Loader from "./components/Loader";
import ProductCard from "./components/ProductCard";

const api = "https://api.escuelajs.co/api/v1/products";

function App() {
  const [products, isLoading, isError] = useFetch(api);

  if (isLoading) {
    return <Loader />;
  }
  // console.log(products);

  return (
    <div>
      <div className="products-container">
        <div className="product-header">Product List</div>
        <div className="product-list">
          {products.length &&
            products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  );
}

export default App;
