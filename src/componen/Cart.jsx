import ReactDOM from 'react-dom';
import { CartProvider, useCart } from 'react-use-cart';

export default function Cart() {
    const {
        isEmpty,
        totalUniqueItems,
        items,
        updateItemQuantity,
        removeItem,
        cartTotal,
    } = useCart();

    if (isEmpty) return <p style={{ color: '#3B82F6' }}>Keranjang Anda kosong</p>;

    return (
        <>
            <h1 style={{ color: '#3B82F6' }}>Keranjang ({totalUniqueItems})</h1>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        <span style={{ color: '#3B82F6' }}>{item.quantity} x {item.title} &mdash;</span>
                        <div className="inline-flex rounded-md shadow-xs m-2" role="group">
                            <button className="px-4 py-2 text-sm font-medium text-white bg-blue-500
                                border border-blue-600 rounded-s-lg hover:bg-blue-600 hover:text-white focus:z-10
                                focus:ring-2 focus:ring-blue-400 focus:text-white dark:bg-blue-600 dark:border-blue-500
                                dark:text-white dark:hover:text-white dark:hover:bg-blue-700 dark:focus:ring-500
                                dark:focus:text-white"
                                onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) - 1)}
                            >
                                -
                            </button>
                            <button className="px-4 py-2 text-sm font-medium text-white bg-blue-500
                                border border-blue-600 rounded-e-lg hover:bg-blue-600 hover:text-white focus:z-10
                                focus:ring-2 focus:ring-blue-400 focus:text-white dark:bg-blue-600 dark:border-blue-500
                                dark:text-white dark:hover:text-white dark:hover:bg-blue-700 dark:focus:ring-500
                                dark:focus:text-white"
                                onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) + 1)}
                            >
                                +
                            </button>
                        </div>
                        <button
                            onClick={() => removeItem(item.id)}
                            style={{ color: '#DC2626', marginLeft: '8px' }}
                        >
                            &times;
                        </button>
                    </li>
                ))}
            </ul>
            ---
            <h2 style={{ color: '#3B82F6' }}>Total Keranjang</h2>
            <p style={{ color: '#3B82F6' }}>Total: ${cartTotal}</p>
        </>
    );
}