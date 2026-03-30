function Footer() {

    return (

        <>
            <footer className="border-t bottom-0 z-50 mt-10  text-sm text-gray-500">
                <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                        <p className="font-medium text-gray-700 mb-2">Biz haqimizda</p>
                        <ul className="space-y-1">
                            <li>Topshirish punktlari</li>
                            <li>Vakansiyalar</li>
                        </ul>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700 mb-2">Foydalanuvchilarga</p>
                        <ul className="space-y-1">
                            <li>Buyurtmalar</li>
                            <li>Qaytarish</li>
                        </ul>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700 mb-2">Tadbirkorlarga</p>
                        <ul className="space-y-1">
                            <li>Uzumda soting</li>
                            <li>Shaxsiy kabinet</li>
                        </ul>
                    </div>
                    <div>
                        <p className="font-medium text-gray-700 mb-2">Ilovani yuklab olish</p>
                        <div className="flex gap-2">
                            <img className="h-8" src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" />
                            <img className="h-8" src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer