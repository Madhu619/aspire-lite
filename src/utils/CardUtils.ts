export function generateCardNumber(): string {
  // Generates a random 16-digit card number
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10))
    .join("")
    .replace(/(\d{4})/g, "$1 ")
    .trim();
}

export function generateExpiryDate(): string {
  // Generates a random expiry date in MM/YY format
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
  const year = String(
    (new Date().getFullYear() % 100) + Math.floor(Math.random() * 5) + 1
  ).padStart(2, "0");
  return `${month}/${year}`;
}
