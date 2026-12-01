const { findStoreByOwnerId } = require("../models/storeModel");
const { getStoreAverage, getRatersByStore } = require("../models/ratingModel");

// GET /api/owner/dashboard?sortBy=&order=
const getOwnerDashboard = async (req, res) => {
  try {
    const { sortBy, order } = req.query;

    // 1. Find the store that belongs to this owner
    const store = await findStoreByOwnerId(req.user.id);
    if (!store) {
      return res.status(404).json({ message: "No store is linked to your account yet" });
    }

    // 2. Get average rating + total count
    const summary = await getStoreAverage(store.id);

    // 3. Get list of users who rated this store
    const raters = await getRatersByStore(store.id, sortBy, order);

    res.json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
      },
      averageRating: summary.average_rating,
      totalRatings: summary.total_ratings,
      raters,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getOwnerDashboard };