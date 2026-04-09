import { useState, useContext } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../CartContext";

function Home() {
  const { products, addToCart } = useContext(CartContext);
  const [counts, setCounts] = useState({});

  const increase = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrease = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  return (
    <div className="grid gap-6 p-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 place-items-center">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          increase={increase}
          decrease={decrease}
          count={counts[item.id] || 0}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default Home;