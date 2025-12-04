export const getSuppliersForProduct = (quotesResponse, productId) => {
  if (!quotesResponse?.data) return [];
  return quotesResponse.data
    .filter((quote) =>
      quote.product_list.some(
        (p) => p.existed_product_id === Number(productId),
      ),
    )
    .map((quote) => ({
      ...quote,
      product: quote.product_list.find(
        (p) => p.existed_product_id === Number(productId),
      ),
    }))
    .sort((a, b) => a.product.unit_target_price - b.product.unit_target_price);
};
