import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductData from '../../data/productdata';
import { useCart } from '../../hook/useCart';
import { sendOrderToTelegram } from '../../utils/telegram';

function ProductDetail() {
    const { id } = useParams();
    const { addItem, openCart } = useCart();

    const product = ProductData.find((p) => String(p.id) === String(id));

    if (!product) {
        return (
            <div className="p-12 text-center text-gray-500 font-medium">
                Product Not Found
            </div>
        );
    }

    const initialSize = Array.isArray(product.size) 
        ? product.size[0]?.label || 'S' 
        : 'S';

    const [selectedSize, setSelectedSize] = useState(initialSize);
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || 'Sage Green');
    const [quantity, setQuantity] = useState(1);
    const [isBuying, setIsBuying] = useState(false);


    const relatedProducts = ProductData.filter(
        (p) => p.category === product.category && String(p.id) !== String(id)
    );

    const getUnitPrice = () => {
        if (selectedSize && Array.isArray(product.size)) {
            const matched = product.size.find((s) => s.label === selectedSize);
            if (matched && matched.value) return Number(matched.value);
        }
        return Number(product.price) || 0;
    };

    const price = getUnitPrice();
    const oriprice = Number(product.oriprice) || 0;
    const savings = oriprice > price ? (oriprice - price).toFixed(2) : 0;
    const discountPercent = oriprice > 0 ? Math.round(((oriprice - price) / oriprice) * 100) : 0;
    const totalPrice = (price * quantity).toFixed(2);

    const handleAddToCart = () => {
        addItem({
            ...product,
            price,
            selectedSize,
            selectedColor,
            quantity
        });
        openCart();
    };

    const handleBuyNow = async () => {
        setIsBuying(true);
        const directOrderPayload = {
            ...product,
            title: product.title || product.category || `Product #${product.id}`,
            selectedSize: selectedSize,
            selectedColor: selectedColor,
            quantity: quantity,
            price: price
        };

        const success = await sendOrderToTelegram(directOrderPayload);

        setIsBuying(false);

        if (success) {
            alert(`Order Successful!\nPaid $${totalPrice} for ${quantity} x "${product.title || product.category}".`);
        } else {
            alert('Failed to send order. Please try again!');
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 my-8 space-y-12">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                <div className="relative w-full rounded-2xl overflow-hidden bg-gray-900 flex items-center justify-center group">
                    {product.img ? (
                        <img 
                            src={product.img} 
                            alt={product.title || product.category} 
                            className="w-full h-full object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="text-gray-400 font-medium py-32">No Image Available</div>
                    )}
                    <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full">
                        {product.category || 'Outerwear'}
                    </span>
                    {discountPercent > 0 && (
                        <span className="absolute top-4 right-4 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                            -{discountPercent}% OFF
                        </span>
                    )}
                </div>
                <div className="flex flex-col gap-6">
                    <div>
                        <span className="text-xs font-display text-indigo-600 uppercase tracking-widest">
                            {product.category}
                        </span>
                        <div className="flex justify-between items-center mt-1">
                            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                                {product.title || product.category}
                            </h1>
                            <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                                <span className="text-amber-500 text-sm">★</span>
                                <span className="font-bold text-xs text-amber-900">{product.rating || '4.8'}</span>
                                <span className="text-gray-400 text-xs">(128)</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-black text-gray-900">
                            ${price.toFixed(2)}
                        </span>
                        {oriprice > price && (
                            <del className="text-lg font-medium text-gray-400">
                                ${oriprice.toFixed(2)}
                            </del>
                        )}
                        {savings > 0 && (
                            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-md border border-emerald-200">
                                Save ${savings}
                            </span>
                        )}
                    </div>

                    {/* Color Selector */}
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                            Color: <span className="text-gray-900">{selectedColor}</span>
                        </label>
                        <div className="flex gap-3">
                            {['Dark Gray', 'White', 'Blue'].map((colorName) => (
                                <button
                                    key={colorName}
                                    onClick={() => setSelectedColor(colorName)}
                                    className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                                        selectedColor === colorName ? 'border-indigo-600 scale-110' : 'border-gray-200'
                                    }`}
                                >
                                    <span 
                                        className="w-6 h-6 rounded-full block" 
                                        style={{
                                            backgroundColor: 
                                                colorName === 'Dark Gray' ? '#2d3748' : 
                                                colorName === 'White' ? '#ffffff' : '#345678',
                                            border: colorName === 'White' ? '1px solid #e2e8f0' : 'none'
                                        }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Size Selector */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                Select Size
                            </label>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {['S', 'M', 'L', 'XL'].map((sizeLabel) => (
                                <button
                                    key={sizeLabel}
                                    onClick={() => setSelectedSize(sizeLabel)}
                                    className={`py-2.5 text-sm font-display rounded-xl border transition-all ${
                                        selectedSize === sizeLabel
                                            ? 'bg-blue-700 text-white border-indigo-600 shadow-md'
                                            : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                                    }`}
                                >
                                    {sizeLabel}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity & CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <div className="flex items-center justify-between border border-gray-200 rounded-xl p-1 bg-gray-50">
                            <button 
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="w-8 h-8 flex items-center justify-center text-gray-600 font-bold hover:bg-white rounded-lg transition-colors"
                            >
                                -
                            </button>
                            <span className="w-10 text-center font-bold text-sm text-gray-800">
                                {quantity}
                            </span>
                            <button 
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-gray-600 font-bold hover:bg-white rounded-lg transition-colors"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="bg-blue-800 text-white hover:bg-blue-900 font-bold py-3.5 px-4 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            <span>🛍️ Add To Cart</span>
                        </button>

                        <button
                            onClick={handleBuyNow}
                            disabled={isBuying}
                            className="bg-green-900 font-display text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-green-600 transition-all active:scale-[0.88] flex items-center justify-center gap-2"
                        >
                            <span>{isBuying ? 'Processing...' : `⚡ Buy Now ($${totalPrice})`}</span>
                        </button>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-3 pt-5 border-t border-gray-100">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-xl">🚚</span>
                            <div>
                                <h4 className="text-xs font-bold text-gray-800">Fast Shipping</h4>
                                <p className="text-[11px] text-gray-500">Delivered within 1-3 days</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-xl">🛡️</span>
                            <div>
                                <h4 className="text-xs font-bold text-gray-800">100% Authentic</h4>
                                <p className="text-[11px] text-gray-500">Guaranteed quality</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-xl">💳</span>
                            <div>
                                <h4 className="text-xs font-bold text-gray-800">Secure Payment</h4>
                                <p className="text-[11px] text-gray-500">Telegram direct ordering</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-xl">💬</span>
                            <div>
                                <h4 className="text-xs font-bold text-gray-800">24/7 Support</h4>
                                <p className="text-[11px] text-gray-500">Fast customer service</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= RELATED PRODUCTS FILTER SECTION ================= */}
            <div className="space-y-6 pt-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                            Similar Products
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                            More items in <strong className="text-indigo-600 font-semibold">{product.category}</strong>
                        </p>
                    </div>

                    <Link
                        to="/shop"
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition"
                    >
                        View All Items →
                    </Link>
                </div>

                {relatedProducts.length === 0 ? (
                    <div className="p-8 text-center text-sm text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                        No other products found in this category.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.slice(0, 4).map((relProduct) => (
                            <Link
                                key={relProduct.id}
                                to={`/product/${relProduct.id}`}
                                className="group bg-white border border-gray-100 rounded-2xl p-3 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                            >
                                <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-100 relative mb-3">
                                    <img
                                        src={relProduct.img}
                                        alt={relProduct.title || relProduct.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] uppercase font-bold text-indigo-600">
                                        {relProduct.category}
                                    </span>
                                    <h3 className="font-bold text-gray-800 text-sm line-clamp-1 group-hover:text-indigo-600 transition-colors">
                                        {relProduct.title || relProduct.name || "Product"}
                                    </h3>
                                    <p className="text-sm font-black text-gray-900">
                                        ${Number(relProduct.price || 0).toFixed(2)}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductDetail;