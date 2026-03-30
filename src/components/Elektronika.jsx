import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Scroll to top
const ScrollToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 w-12 h-12 bg-purple-600 text-white text-2xl rounded-full shadow-lg hover:bg-purple-700 z-50"
    >
      ↑
    </button>
  );
};

export default function Elektronika() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [colors, setColors] = useState([]);
  const [brands, setBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 15000000]);

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => {
        setProducts(res.data);
        setColors([...new Set(res.data.map(p => p.color).filter(Boolean))]);
        setBrands([...new Set(res.data.map(p => p.brand).filter(Boolean))]);
      })
      .catch(err => console.error(err));
  }, []);

  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    p.price >= priceRange[0] &&
    p.price <= priceRange[1] &&
    (selectedColors.length === 0 || selectedColors.includes(p.color)) &&
    (selectedBrands.length === 0 || selectedBrands.includes(p.brand))
  );

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, "electronics"); // uniqueId uchun kategoriya
  };

  return (
    <div className="min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold text-center mt-12 mb-8">Elektronika</h1>

      <div className="container mx-auto px-4 py-8 flex gap-8">
        
        {/* FILTER */}
        <aside className="w-64 bg-white rounded-2xl p-6 h-fit sticky top-10">
          <h3 className="font-bold mb-4">Narx</h3>
          <input type="range" min="0" max="15000000" step="100000"
            value={priceRange[1]} onChange={e => setPriceRange([0, +e.target.value])}
            className="w-full accent-purple-600"
          />
          <p className="text-sm mt-2">{priceRange[1].toLocaleString()} so‘m gacha</p>

          <h3 className="font-bold mt-6 mb-2">Rang</h3>
          {colors.map(c => (
            <label key={c} className="flex gap-2">
              <input type="checkbox"
                onChange={() =>
                  setSelectedColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
                }
              />
              {c}
            </label>
          ))}

          <h3 className="font-bold mt-6 mb-2">Brend</h3>
          {brands.map(b => (
            <label key={b} className="flex gap-2">
              <input type="checkbox"
                onChange={() =>
                  setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b])
                }
              />
              {b}
            </label>
          ))}
        </aside>

        {/* PRODUCTS */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/elektronika/${p.id}`)} // <-- shu yerda
              className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer flex flex-col"
            >
              <div className="p-4 bg-gray-50 flex justify-center">
                <img src={p.image} className="h-48 object-contain" alt={p.title} />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold line-clamp-2">{p.title}</h3>
                <p className="text-purple-600 font-bold mt-2">{p.price.toLocaleString()} so‘m</p>
                <button onClick={(e) => handleAddToCart(p, e)}
                  className="mt-auto bg-purple-600 text-white py-2 rounded-xl hover:bg-purple-700 transition">
                  Savatga qo‘shish
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <ScrollToTop />
    </div>
  );
}
