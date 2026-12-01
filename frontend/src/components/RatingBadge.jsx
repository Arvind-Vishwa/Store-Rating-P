// Shows a rating as a clear pill: "★ 4.5"
function RatingBadge({ value, mine = false, emptyText = "No ratings yet" }) {
  if (value === null || value === undefined) {
    return <span className="badge badge-muted">{emptyText}</span>;
  }

  return (
    <span className={`badge rating-badge ${mine ? "mine" : ""}`}>
      ★ {mine ? value : Number(value).toFixed(1)}
    </span>
  );
}

export default RatingBadge;