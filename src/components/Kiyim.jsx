import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// ================= SCROLL TO TOP =================
const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

export default function Kiyim() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    gender: "",
    age: "",
    sizes: [],
    material: "",
    brend: "",
    season: [],
    price: "",
    durability: "",
    country: "",
  });

  // ========== FETCH MAHSULOTLAR ==========
  useEffect(() => {
    axios
      .get("http://localhost:5000/kiyim")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Ma'lumot yuklashda xato:", err));
  }, []);

  // ========== FILTER + SEARCH ==========
  const filteredProducts = products.filter((p) => {
    return (
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (filters.gender === "" || p.gender === filters.gender) &&
      (filters.age === "" || p.age === filters.age) &&
      (filters.sizes.length === 0 ||
        filters.sizes.some((s) => p.sizes.includes(s))) &&
      (filters.material === "" || p.material === filters.material) &&
      (filters.brend === "" || p.brend === filters.brend) &&
      (filters.season.length === 0 ||
        filters.season.some((s) => p.season.includes(s))) &&
      (filters.price === "" || p.price <= Number(filters.price)) &&
      (filters.durability === "" || p.durability === filters.durability) &&
      (filters.country === "" || p.country === filters.country)
    );
  });

  // ========== SAVATGA QO'SHISH ==========
  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, "kiyim"); // category bilan savatga qo'shish
  };

  // ========== JSX ==========
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center mt-12 mb-8">
        Erkaklar uchun kiyimlar
      </h1>

      <div className="container mx-auto px-4 flex gap-8">
        {/* ================= SIDEBAR FILTER ================= */}
        <aside className="w-72 shrink-0 bg-white rounded-2xl p-6 sticky top-10 h-fit">
          <h3 className="text-xl font-bold mb-6">Filterlar</h3>

          {/* Gender */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Jins</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.gender}
              onChange={(e) =>
                setFilters({ ...filters, gender: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="erkaklar uchun">Erkaklar</option>
              <option value="ayollar uchun">Ayollar</option>
            </select>
          </div>

          {/* Age */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Yosh</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.age}
              onChange={(e) =>
                setFilters({ ...filters, age: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="20-30 yosh">20-30 yosh</option>
              <option value="30-60 yosh">30-60 yosh</option>
            </select>
          </div>

          {/* Sizes */}
          <div className="mb-5">
            <label className="block font-medium mb-2">O‘lcham</label>
            <div className="grid grid-cols-3 gap-2">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <label
                  key={size}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.sizes.includes(size)}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        sizes: prev.sizes.includes(size)
                          ? prev.sizes.filter((s) => s !== size)
                          : [...prev.sizes, size],
                      }))
                    }
                    className="w-4 h-4 text-purple-600 rounded"
                  />
                  <span>{size}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Material */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Material</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.material}
              onChange={(e) =>
                setFilters({ ...filters, material: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="jun">Jun</option>
              <option value="paxta">Paxta</option>
              <option value="teri">Teri</option>
            </select>
          </div>

          {/* Brend */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Brend</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.brend}
              onChange={(e) =>
                setFilters({ ...filters, brend: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="Zara">Zara</option>
              <option value="H&M">H&M</option>
              <option value="Nike">Nike</option>
            </select>
          </div>

          {/* Season */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Mavsum</label>
            {["yoz", "bahor", "kuz", "qish"].map((season) => (
              <label
                key={season}
                className="flex items-center gap-2 mb-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.season.includes(season)}
                  onChange={() =>
                    setFilters((prev) => ({
                      ...prev,
                      season: prev.season.includes(season)
                        ? prev.season.filter((s) => s !== season)
                        : [...prev.season, season],
                    }))
                  }
                  className="w-4 h-4 text-purple-600 rounded"
                />
                <span className="capitalize">{season}</span>
              </label>
            ))}
          </div>

          {/* Price */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Maksimal narx</label>
            <input
              type="number"
              placeholder="so'm"
              className="w-full border rounded-lg p-3"
              value={filters.price}
              onChange={(e) =>
                setFilters({ ...filters, price: e.target.value })
              }
            />
          </div>

          {/* Durability */}
          <div className="mb-5">
            <label className="block font-medium mb-2">Chidamlilik</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.durability}
              onChange={(e) =>
                setFilters({ ...filters, durability: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="Yuqori">Yuqori</option>
              <option value="O‘rta">O‘rta</option>
            </select>
          </div>

          {/* Country */}
          <div className="mb-6">
            <label className="block font-medium mb-2">Mamlakat</label>
            <select
              className="w-full border rounded-lg p-3"
              value={filters.country}
              onChange={(e) =>
                setFilters({ ...filters, country: e.target.value })
              }
            >
              <option value="">Barchasi</option>
              <option value="Italiya">Italiya</option>
              <option value="Turkiya">Turkiya</option>
              <option value="Xitoy">Xitoy</option>
            </select>
          </div>

          <button
            onClick={() =>
              setFilters({
                gender: "",
                age: "",
                sizes: [],
                material: "",
                brend: "",
                season: [],
                price: "",
                durability: "",
                country: "",
              })
            }
            className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-medium"
          >
            Barcha filterlarni tozalash
          </button>
        </aside>

        {/* ================= MAHSULOTLAR ================= */}
      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  {filteredProducts.length === 0 ? (
    <p className="col-span-full text-center text-gray-500 text-xl mt-10">
      Mahsulot topilmadi 😔
    </p>
  ) : (
    filteredProducts.map((product) => (
      <div
        key={product.id}
        onClick={() => navigate(`/product/kiyim/${product.id}`)}
        className="bg-white rounded-2xl shadow hover:shadow-xl transition-all cursor-pointer overflow-hidden flex flex-col"
      >
        {/* Rasmlar */}
        <div className="bg-gray-50 p-6 flex justify-center">
          <img
            src={product.img[0]} // agar array bo'lsa
            alt={product.title}
            className="h-60 object-contain"
          />
        </div>

        {/* Mahsulot info */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-semibold text-lg line-clamp-2 mb-3">
            {product.title}
          </h3>
          <p className="text-purple-600 font-bold text-xl mb-4">
            {product.price.toLocaleString()} so‘m
          </p>

          {/* Savatga qo‘shish */}
          <button
            onClick={(e) => handleAddToCart(product, e)}
            className="mt-auto bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition font-semibold"
          >
            Savatga qo‘shish
          </button>
        </div>
      </div>
    ))
  )}
</div>

      </div>

      <ScrollToTop />
    </div>
  );
}
