import { useEffect, useState } from "react";
import HeroCarousel from "./HeroCarousel";
import { useCart } from "../context/CartContext";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/home")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    const { addToCart } = useCart();


    return (
        <div className="bg-gray-100 container min-h-screen">
            <HeroCarousel />

            <div className="px-4 mt-6">
                <h2 className="text-xl font-semibold mb-4">
                    Tavsiya etamiz
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-lg transition"
                        >
                            {/* image */}
                            <div className="relative">
                                <img
                                    src={p.img[0]}
                                    alt=""
                                    className="rounded-xl w-full h-[160px] object-cover"
                                />

                                <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded-lg">
                                    -20%
                                </span>
                            </div>

                            {/* title */}
                            <h3 className="mt-2 text-sm font-medium line-clamp-2">
                                {p.title}
                            </h3>

                            {/* brand */}
                            <p className="text-xs text-gray-500">
                                {p.brend}
                            </p>

                            {/* rating */}
                            <div className="text-xs text-gray-500 mt-1">
                                ⭐ {p.rating}
                            </div>

                            {/* price */}
                            <div className="mt-2">
                                <p className="text-purple-600 font-semibold">
                                    {p.price.toLocaleString()} so'm
                                </p>
                            </div>

                            {/* button */}
                            <button
                                onClick={() => addToCart(p, "uyrozgor")}
                                className="mt-3 w-full bg-purple-600 text-white py-1.5 rounded-lg text-sm hover:bg-purple-700 transition"
                            >
                                🛒 Savatga
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}