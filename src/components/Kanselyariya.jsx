import { useEffect, useState } from "react";

function Kanselyariya() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/kanselyariya")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  useEffect(() => {
    let data = products;

    if (type !== "all") {
      data = data.filter(p => p.type === type);
    }

    if (search) {
      data = data.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(data);
  }, [search, type, products]);

  const addToCart = product => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kanselyariya</h1>

      <input
        placeholder="Qidirish..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: 10, width: "100%", marginBottom: 10 }}
      />

      <select
        value={type}
        onChange={e => setType(e.target.value)}
        style={{ padding: 10, marginBottom: 20 }}
      >
        <option value="all">Hammasi</option>
        <option value="ruchka">Ruchkalar</option>
        <option value="qalam">Qalamlar</option>
        <option value="marker">Markerlar</option>
        <option value="daftar">Daftarlar</option>
        <option value="papka">Papka</option>
        <option value="asbob">Asboblar</option>
      </select>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 10 }}>
            <img
              src={p.image}
              alt={p.title}
              style={{ width: "100%", height: 150, objectFit: "cover" }}
            />
            <h4>{p.title}</h4>
            <p>{p.price} so‘m</p>
            <button onClick={() => addToCart(p)}>Savatchaga</button>
          </div>
        ))}
      </div>

      <h2>Savatcha ({cart.length})</h2>
      {cart.map((c, i) => (
        <p key={i}>{c.title} – {c.price} so‘m</p>
      ))}
    </div>
  );
}

export default Kanselyariya;
