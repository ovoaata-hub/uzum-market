// src/pages/QishgiKolleksiya.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

// Bitta karta komponenti
function ProductCard({ product, addToCart, navigate, delay = 0 }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1000 + delay); // 5s + har bir kartaga delay
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      onClick={() => navigate(`/product/qishgiKolleksiya/${product.id}`)}
      className={`bg-white rounded-2xl shadow hover:shadow-xl p-4 flex flex-col cursor-pointer transition-all duration-700 ease-in-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
    >
      <img
        src={product.img[0]}
        className="h-56 w-full object-cover rounded-xl"
      />

      <h3 className="mt-3 text-sm font-medium line-clamp-2">{product.title}</h3>

      <p className="text-purple-600 font-bold mt-2">{product.price.toLocaleString()} so‘m</p>

      <div className="mt-auto flex gap-2 pt-3">
        <button
          onClick={(e) => {
            e.stopPropagation(); // klikni kartadan ajratadi
            addToCart(product, "qishgiKolleksiya");
          }}
          className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
        >
          🛒 Savatga
        </button>
      </div>
    </div>
  );
}

export default function QishgiKolleksiya() {
  const [products, setProducts] = useState([]);
  const [price, setPrice] = useState(3000000);

  const [types, setTypes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [colors, setColors] = useState([]);

  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/qishkiKolleksiya").then(res => {
      setProducts(res.data);

      setTypes([...new Set(res.data.map(p => p.type))]);
      setBrands([...new Set(res.data.map(p => p.brend))]);
      setColors([...new Set(res.data.flatMap(p => p.color))]);
    });
  }, []);

  const toggle = (value, setFn, state) => {
    setFn(
      state.includes(value)
        ? state.filter(x => x !== value)
        : [...state, value]
    );
  };

  const filtered = products.filter(p => {
    return (
      p.price <= price &&
      (selectedTypes.length === 0 || selectedTypes.includes(p.type)) &&
      (selectedBrands.length === 0 || selectedBrands.includes(p.brend)) &&
      (selectedColors.length === 0 || p.color.some(c => selectedColors.includes(c)))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-[260px_1fr] gap-8">

      {/* FILTER */}
      <aside className="bg-white rounded-2xl shadow p-6 space-y-6 sticky top-10">
        <h2 className="text-xl font-bold">Filtrlar</h2>

        {/* PRICE */}
        <div>
          <p className="font-semibold">Narx</p>
          <input
            type="range"
            min="100000"
            max="3000000"
            step="50000"
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
            className="w-full accent-purple-600"
          />
          <p className="text-purple-600 font-bold mt-1">{price.toLocaleString()} so‘m gacha</p>
        </div>

        {/* TYPE */}
        <div>
          <p className="font-semibold mb-2">Tur</p>
          {types.map(t => (
            <label key={t} className="flex gap-2 text-sm">
              <input type="checkbox" onChange={() => toggle(t, setSelectedTypes, selectedTypes)} />
              {t}
            </label>
          ))}
        </div>

        {/* BRAND */}
        <div>
          <p className="font-semibold mb-2">Brend</p>
          {brands.map(b => (
            <label key={b} className="flex gap-2 text-sm">
              <input type="checkbox" onChange={() => toggle(b, setSelectedBrands, selectedBrands)} />
              {b}
            </label>
          ))}
        </div>

        {/* COLOR */}
        <div>
          <p className="font-semibold mb-2">Rang</p>
          {colors.map(c => (
            <label key={c} className="flex gap-2 text-sm">
              <input type="checkbox" onChange={() => toggle(c, setSelectedColors, selectedColors)} />
              {c}
            </label>
          ))}
        </div>
      </aside>

      {/* PRODUCTS */}
      <div className="grid grid-cols-4 gap-6">
        {filtered.map((item, index) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
            navigate={navigate}
            delay={index * 200} 
          />
        ))}
      </div>

    </div>
  );
}
