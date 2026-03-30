import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


const KiyimDetail = () => {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [activeImage, setActiveImage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/kiyim/${id}`)
            .then(res => {
                setProduct(res.data);
                setActiveImage(res.data?.img?.[0]);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        if (product?.images?.length) {
            setActiveImage(product.images[0]); // birinchi rasm avtomatik tanlanadi
        }
    }, [product]);


    if (loading) {
        return (
            <>

                <div className="min-h-screen flex items-center justify-center text-xl text-purple-600">
                    Yuklanmoqda...
                </div>
            </>
        );
    }

    if (!product) {
        return (
            <>

                <div className="min-h-screen flex items-center justify-center text-gray-500">
                    Mahsulot topilmadi
                </div>
            </>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
 

            <div className="grid grid-cols-1 ml-10 lg:grid-cols-3 gap-8">

                {/* LEFT */}
                <div className="lg:col-span-2">

                    {/* TITLE */}
                    <h1 className="text-2xl font-semibold mb-2">
                        {product.title}
                    </h1>

                    {/* RATING */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                        ⭐ {product.rating || 4.9}
                        <span>({product.reviews || 37839} sharh)</span>
                        <span>• {product.orders || "260 000+"} buyurtma</span>
                    </div>

                    {/* IMAGES */}
                    <div className=" rounded-xl flex gap-4">

                        {/* Thumbnails */}
                        <div className="flex flex-col rounded-xl gap-2">
                            {(product.img || []).map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    onClick={() => setActiveImage(img)}
                                    className={`w-16 h-16 object-contain rounded-lg border cursor-pointer transition
          ${activeImage === img ? "border-purple-600" : "border-gray-200"}`}
                                />
                            ))}
                        </div>

                        {/* Main images */}
                        <div className="flex gap-4 flex-1 bg-gray-50 rounded-2xl p-6">
                            {(product.img || []).map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={product.title}
                                    className="w-1/2 h-[420px] object-contain rounded-xl"
                                />
                            ))}
                        </div>

                    </div>




                    {/* DESCRIPTION */}
                    <div className="text-gray-600 ml-25 leading-relaxed space-y-3">
                        <p>
                            {product.tavsif}
                        </p>
                    </div>

                    {/* CHARACTERISTICS */}
                    <div className="mt-8 bg-white ml-20  rounded-2xl shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Xususiyatlar</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            <p><b>Brend:</b> {product.brend}</p>
                            <p><b>Rang:</b> {product.color}</p>
                            <p><b>Material:</b> {product.material}</p>
                            <p><b>Mamlakat:</b> {product.country}</p>
                            <p><b>Yosh:</b> {product.age}</p>
                            <p><b>Mavsum:</b> {product.season?.join(", ")}</p>
                            <p><b>O‘lchamlar:</b> {product.sizes?.join(", ")}</p>
                            <p><b>Mahkamlagich:</b> {product.fastener}</p>
                        </div>
                    </div>

                </div>

                {/* RIGHT */}
                <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4 sticky top-6">

                    <div className="bg-purple-100 text-purple-700 text-sm font-semibold px-4 py-2 rounded-xl inline-block">
                        Foyda xitlari
                    </div>

                    <div>
                        <div className="text-3xl font-bold text-purple-600">
                            {product.price.toLocaleString()} so‘m
                        </div>

                        <div className="text-sm text-gray-400">
                            Uzum kartasisiz
                            <span className="line-through ml-1">
                                {(product.oldPrice || product.price + 200000).toLocaleString()} so‘m
                            </span>
                        </div>
                    </div>

                    {/* INSTALLMENT */}
                    <div className="bg-gray-50 rounded-xl p-3">
                        <div className="flex justify-between items-center bg-white rounded-lg px-3 py-2">
                            <span className="bg-yellow-300 px-2 py-1 rounded text-sm font-semibold">
                                {Math.round(product.price / 24).toLocaleString()} so‘m
                            </span>
                            <span className="text-sm text-gray-600">× 24 oy</span>
                            <span className="text-gray-400">›</span>
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition">
                        Savatga qo‘shish
                        <div className="text-xs opacity-80">Ertaga yetkazib beramiz</div>
                    </button>

                    <button className="w-full bg-gray-100 py-3 rounded-xl font-medium hover:bg-gray-200">
                        1 klikda xarid qilish
                    </button>

                    {/* INFO */}
                    <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                            <span className="bg-green-100 text-green-600 px-2 py-1 rounded">✓</span>
                            5 dona xarid qilish mumkin
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded">🔥</span>
                            Bu haftada 1399 kishi sotib oldi
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default KiyimDetail;
