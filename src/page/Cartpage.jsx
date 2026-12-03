import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { useCart } from '../hook/useCart';
import CartItem from '../component/cart/cartItem';
import { sendOrderToTelegram } from '../utils/telegram';

const getItemUnitPrice = (item) => {
    if (item.selectedSize && Array.isArray(item.size)) { 
        const matchedSize = item.size.find((s) => s.label === item.selectedSize); 
        if (matchedSize && matchedSize.value) { 
            return Number(matchedSize.value);
        }
    }
    return Number(item.price) 
};

function Cartpage() {
    const { items, updateQuantity, removeItem, clearCart } = useCart();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const subtotal = items.reduce(
        (total, item) => total + getItemUnitPrice(item) * (Number(item.quantity) || 1), 0 
    );

    const handleCheckout = async () => {
        setIsSubmitting(true);


        const success = await sendOrderToTelegram(items);

        setIsSubmitting(false);

        if (success) {
            alert(`ការកម្ម៉ង់របស់អ្នកត្រូវបានផ្ញើជោគជ័យ!\n\nតម្លៃសរុប: $${subtotal.toFixed(2)}`);
            if (clearCart) clearCart(); 
        } else {
            alert('មានបញ្ហាក្នុងការផ្ញើការកម្ម៉ង់។ សូមព្យាយាមម្តងទៀត!');
        }
    };

    if (items.length === 0) {
        return (
            <div className='mx-auto max-w-xl px-6 py-24 text-center'>
                <p className='font-display text-xl text-white'>Your cart is silent</p>
                <p className='text-gray-400 mt-2 mb-6'>Add something worth listening to.</p>
                <Link to="/shop" className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Browse the catalog
                </Link>
            </div>
        );
    }

    return (
        <div className='mx-auto max-w-6xl px-6 py-14'>
            <h1 className='font-display text-2xl font-semibold text-white'>Your Cart</h1>
            <div className='mt-8 grid gap-10 md:grid-cols-3'>
                <div className='md:col-span-2 space-y-4'>
                    {items.map((item, index) => (
                        <CartItem
                            key={`${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}-${index}`}
                            item={item}
                            onUpdateQuantity={updateQuantity}
                            onRemove={removeItem}
                        />
                    ))}
                </div>

                <div className="h-fit rounded-lg border border-gray-200 bg-white p-6 shadow-md">
                    <div className='pb-4 border-b border-gray-200'>
                        <h2 className="font-extrabold text-xl text-orange-800 uppercase tracking-wider">
                            ទំនិញសរុប
                        </h2>
                        <p className='text-sm text-gray-500 mt-1'>សូមពិនិត្យមើលទំនិញរបស់អ្នក</p>
                    </div>

                    <div className="space-y-3 py-4 border-b border-gray-200 max-h-60 overflow-y-auto">
                        {items.map((item, index) => {
                            const unitPrice = getItemUnitPrice(item); //[cite: 2]
                            const quantity = Number(item.quantity) || 1;
                            const title = item.title || item.name || `${item.category || 'Item'} #${item.id}`; //[cite: 2]
                            return (
                                <div key={`${item.id}-${index}`} className="flex justify-between text-sm text-gray-700">
                                    <span className="truncate pr-2">{title} (x{quantity})</span>
                                    <span className="font-medium whitespace-nowrap">${(unitPrice * quantity).toFixed(2)}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-4 flex justify-between font-mono text-base font-bold text-gray-900">
                        <span>តម្លៃសរុប</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={isSubmitting}
                        className="mt-6 w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <span>កំពុងដំណើរការ...</span>
                        ) : (
                            <span>💳 បង់ប្រាក់ / Checkout (${subtotal.toFixed(2)})</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Cartpage;