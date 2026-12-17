const requiredText = ["name", "description", "category", "imageUrl"];

export function validateProductInput(body) {
  const errors = {};
  for (const field of requiredText) {
    if (typeof body[field] !== "string" || !body[field].trim()) {
      errors[field] = `${field} is required`;
    }
  }
  const price = Number(body.price);
  if (body.price === "" || body.price === undefined || !Number.isFinite(price) || price <= 0) {
    errors.price = "Price must be a number greater than zero";
  }
  const stock = Number(body.stockQuantity);
  if (body.stockQuantity === "" || body.stockQuantity === undefined ||
      !Number.isInteger(stock) || stock < 0) {
    errors.stockQuantity = "Stock quantity must be a whole number zero or greater";
  }
  if (body.imageUrl && !/^https?:\/\/.+/i.test(body.imageUrl.trim())) {
    errors.imageUrl = "Image URL must start with http:// or https://";
  }
  return errors;
}
