// 4.5 → "4.5 ★"   null → "No ratings yet"
export const formatRating = (rating) => {
  if (rating === null || rating === undefined) return "No ratings yet";
  return `${Number(rating).toFixed(1)} ★`;
};