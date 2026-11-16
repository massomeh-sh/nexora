const withPricing = (product) => {
    if (!product) return product;
    const p = typeof product.toObject === 'function' ? product.toObject() : product;

    const price = Number(p.price) || 0;
    const discountPrice = Number(p.discountPrice) || 0;
    const hasDiscount = discountPrice > 0 && discountPrice < price;

    return {
        ...p,
        finalPrice: hasDiscount ? discountPrice : price,
        discountPercent: hasDiscount
            ? Math.round((1 - discountPrice / price) * 100)
            : 0,
    };
};

module.exports = { withPricing };