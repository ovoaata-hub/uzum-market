import { motion } from "framer-motion";

const ProductCard = ({ product, addToCart, cartIconRef }) => {

    const flyToCart = (e) => {
        const img = e.currentTarget.parentNode.parentNode.querySelector("img");
        const imgRect = img.getBoundingClientRect();
        const cartRect = cartIconRef.current.getBoundingClientRect();

        const flyImg = img.cloneNode(true);
        flyImg.style.position = "fixed";
        flyImg.style.top = imgRect.top + "px";
        flyImg.style.left = imgRect.left + "px";
        flyImg.style.width = imgRect.width + "px";
        flyImg.style.height = imgRect.height + "px";
        flyImg.style.borderRadius = "12px";
        flyImg.style.zIndex = 9999;
        flyImg.style.transition = "all 0.8s ease-in-out";
        document.body.appendChild(flyImg);

        setTimeout(() => {
            flyImg.style.top = cartRect.top + "px";
            flyImg.style.left = cartRect.left + "px";
            flyImg.style.width = "0px";
            flyImg.style.height = "0px";
            flyImg.style.opacity = 0;
        }, 50);

        setTimeout(() => document.body.removeChild(flyImg), 900);

        addToCart(product); // Cartga qo‘shish
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col cursor-pointer hover:shadow-2xl transition">
            <div className="bg-gray-50 w-full p-4 flex justify-center items-center overflow-hidden rounded-2xl">
                {product.img && product.img.length > 0 ? (
                    <img
                        src={product.img[0]}
                        alt={product.title}
                        className="w-full h-48 object-contain"
                    />
                ) : (
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">
                        Rasm mavjud emas
                    </div>
                )}
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">{product.title}</h3>
                <div className="mt-auto flex flex-col gap-2">
                    <div className="text-purple-600 font-bold">{product.price.toLocaleString()} so'm</div>
                    <div className="text-gray-500 text-sm">{product.brend}</div>
                    <button
                        onClick={(e) => { e.stopPropagation(); flyToCart(e); }}
                        className="bg-purple-600 text-white py-2 rounded-xl font-semibold hover:bg-purple-700 transition"
                    >
                        Savatga qo‘shish
                    </button>
                </div>
            </div>
        </div>
    );
};
