// Formats a number as Indian Rupee currency, e.g. 2450 -> ₹2,450.00
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
};

// Formats an ISO date string (2026-07-01) -> "01 Jul 2026"
export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Returns YYYY-MM key used for grouping expenses by month
export const getMonthKey = (dateStr) => dateStr.slice(0, 7);
