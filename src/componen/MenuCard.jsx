import React, {useState} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";
import ReactDOM from 'react-dom';
import { CartProvider, useCart} from 'react-use-cart';

export default function MenuCard({ menuData}) {
    // eslint-disable-next-line no-unused-vars
    const [count, setCount] = useState(1);
    const price = menuData.price.toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

    // eslint-disable-next-line no-unused-vars
    const { addItem, inCart, setCartMetadata } = useCart();
    const alreadyAdded = inCart(menuData.id);

    return(
        <div className="w-72 bg-blue-100 shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
            <button className="absolute end-4 top-4 z-10 rounded-full bg-white p-1.5 text-gray-900 transition hover:text-gray-900/75">
                <FontAwesomeIcon icon={faHeart}/>
            </button>
            
            <img src={menuData.image} alt={menuData.name} className="h-80 w-72 object-cover rounded-t-xl"/>
            <p className="text-xl font-bold text-blue-900 mt-4">{menuData.title}</p>
            <p className="text-gray-900 text-sm mt-2 p-2">{menuData.description}</p>
            <p className={`text-gray-900 font-bold text-lg ${menuData.soldOut ? "sold-out" :""}`}>
                {menuData.soldOut ? "SOLD OUT" : price}
            </p>

            <div className=' inset-x-0 bottom-0'>
                <button
                    className={`block w-full rounded-sm p-4 text-sm font-medium transition ${
                        menuData.soldOut 
                            ? "bg-gray-300 cursor-not-allowed text-gray-500" // Warna non-aktif yang lebih kalem
                            : "bg-blue-300 hover:scale-105 text-blue-800" // Warna biru kalem untuk tombol aktif
                    }`}
                    onClick={() => addItem(menuData)}
                    disabled={menuData.soldOut}
                >
                    <FontAwesomeIcon icon={faCartPlus}/> {alreadyAdded ? "Tambah lagi" : "Tambah ke Keranjang"}
                </button>
            </div>
        </div>
    );
}