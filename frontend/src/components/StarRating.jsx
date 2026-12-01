import { useState } from "react";

function StarRating({ value = 0, onChange, readOnly = false }) {
  const [hover, setHover] = useState(0);

  return (
    <div className={`stars ${readOnly ? "readonly" : ""}`} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= (hover || value) ? "active" : ""}
          onClick={() => !readOnly && onChange(star)}
          onMouseEnter={() => !readOnly && setHover(star)}
          disabled={readOnly}
          title={`${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default StarRating;