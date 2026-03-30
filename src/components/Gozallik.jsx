import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Gozallik() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ brand: [], type: [], color: [] });
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get("http://localhost:5000/gozallik").then(res => {
      setData(res.data);
      setFiltered(res.data);
    });
  }, []);

  useEffect(() => {
    let result = data;

    Object.keys(filters).forEach(key => {
      if (filters[key].length > 0) {
        result = result.filter(p => filters[key].includes(p[key]));
      }
    });

    setFiltered(result);
  }, [filters, data]);

  const toggle = (key, val) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(val)
        ? prev[key].filter(v => v !== val)
        : [...prev[key], val]
    }));
  };

  const uniq = key => [...new Set(data.map(p => p[key]))];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-8">

      {/* FILTER */}
      <div className="col-span-3 bg-white p-5 rounded-xl shadow space-y-6">
        {["brand", "type", "color"].map(key => (
          <div key={key}>
            <h3 className="font-bold mb-2 capitalize">{key}</h3>
            {uniq(key).map(val => (
              <label key={val} className="flex gap-2 text-sm cursor-pointer mb-1">
                <input
                  type="checkbox"
                  onChange={() => toggle(key, val)}
                  checked={filters[key].includes(val)}
                />
                {val}
              </label>
            ))}
          </div>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="col-span-9 grid grid-cols-4 gap-6">

        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow hover:shadow-xl p-4 flex flex-col">

            {/* click => detail */}
            <div onClick={() => navigate(`/product/gozallik/${p.id}`)} className="cursor-pointer">
              <img src={p.img[0]} className="h-40 mx-auto object-contain" />
              <h3 className="text-sm mt-3 line-clamp-2">{p.title}</h3>
            </div>

            <p className="text-purple-600 font-bold mt-2">{p.price.toLocaleString()} so‘m</p>

            <button
              onClick={() => addToCart(p, "gozallik")}
              className="mt-auto bg-purple-600 text-white py-2 rounded-lg"
            >
              Savatga
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}
