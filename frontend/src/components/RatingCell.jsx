import { useState } from "react";
import api from "../api/axios";
import StarRating from "./StarRating";

// One rating box for one store row
function RatingCell({ store, onSaved }) {
  const [value, setValue] = useState(store.my_rating || 0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const hasRated = store.my_rating !== null; // already rated before?
  const changed = value !== (store.my_rating || 0);

  const handleSave = async () => {
    if (value < 1 || value > 5) {
      setError("Please select 1 to 5 stars");
      return;
    }

    try {
      setSaving(true);
      setError("");

      // Not rated yet → POST (submit). Already rated → PUT (modify).
      const res = hasRated
        ? await api.put(`/stores/${store.id}/rating`, { rating: value })
        : await api.post(`/stores/${store.id}/rating`, { rating: value });

      onSaved(store.id, res.data.my_rating, res.data.overall_rating, res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save rating");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rating-cell">
      <StarRating value={value} onChange={setValue} />
      {value === 0 && <span className="hint">Tap a star to rate</span>}
      <button
        className="btn btn-primary btn-small"
        onClick={handleSave}
        disabled={saving || !changed || value === 0}
      >
        {saving ? "Saving..." : hasRated ? "Update rating" : "Submit rating"}
      </button>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default RatingCell;