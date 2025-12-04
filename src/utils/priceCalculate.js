export const calculateTotalPrice = (
  selectedProducts,
  selectedSuppliers,
  quotesResponse,
  getSuppliersForProduct,
) => {
  let totalPrice = 0;
  let details = [];

  // Calculate base prices
  Object.keys(selectedProducts).forEach((productId) => {
    if (selectedProducts[productId]) {
      const quoteId = selectedSuppliers[productId];
      const suppliers = getSuppliersForProduct(quotesResponse, productId);
      const selectedSupplier = suppliers.find((s) => s.Quote_id === quoteId);

      if (selectedSupplier?.product) {
        const price =
          parseFloat(selectedSupplier.product.unit_target_price) || 0;
        const quantity =
          parseInt(selectedSupplier.product.product_quantity) || 0;
        const subtotal = price * quantity;

        totalPrice += subtotal;
        details.push({productId, price, quantity, subtotal});
      }
    }
  });

  // Calculate financial breakdown
  const commission = totalPrice * 0.02;
  const grossTotal = totalPrice + commission;
  const vat = grossTotal * 0.05;
  const netTotal = grossTotal + vat;

  return {
    totalPrice: Number(totalPrice.toFixed(2)),
    commission: Number(commission.toFixed(2)),
    grossTotal: Number(grossTotal.toFixed(2)),
    vat: Number(vat.toFixed(2)),
    netTotal: Number(netTotal.toFixed(2)),
    details,
  };
};
