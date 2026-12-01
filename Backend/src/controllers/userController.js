const { getAllStoresForUser, findStoreById } = require("../models/storeModel");
const {
  findRating,
  addRating,
  updateRating,
  getStoreAverage,
} = require("../models/ratingModel");
const { validateRating } = require("../utils/validate");

// GET /api/stores?name=&address=&sortBy=&order=
const getStores = async (req, res) => {
  try {
    const { name, address, sortBy, order } = req.query;

    const stores = await getAllStoresForUser(
      req.user.id,
      { name, address },
      sortBy,
      order
    );

    res.json({ stores });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/stores/:id/rating   body: { "rating": 4 }
const submitRating = async (req, res) => {
  try {
    const storeId = req.params.id;
    const { rating } = req.body;

    // 1. Validate rating
    const ratingError = validateRating(rating);
    if (ratingError) {
      return res.status(400).json({ message: ratingError });
    }

    // 2. Check store exists
    const store = await findStoreById(storeId);
    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // 3. User can rate a store only once
    const existingRating = await findRating(req.user.id, storeId);
    if (existingRating) {
      return res.status(409).json({
        message: "You already rated this store. Use modify rating instead.",
      });
    }

    // 4. Save rating
    await addRating(req.user.id, storeId, Number(rating));

    // 5. Send back the new average
    const summary = await getStoreAverage(storeId);
    res.status(201).json({
      message: "Rating submitted successfully",
      my_rating: Number(rating),
      overall_rating: summary.average_rating,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/stores/:id/rating   body: { "rating": 5 }
const modifyRating = async (req, res) => {
  try {
    const storeId = req.params.id;
    const { rating } = req.body;

    const ratingError = validateRating(rating);
    if (ratingError) {
      return res.status(400).json({ message: ratingError });
    }

    const store = await findStoreById(storeId);
    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // User must have rated before they can modify
    const existingRating = await findRating(req.user.id, storeId);
    if (!existingRating) {
      return res.status(404).json({
        message: "You have not rated this store yet. Submit a rating first.",
      });
    }

    await updateRating(req.user.id, storeId, Number(rating));

    const summary = await getStoreAverage(storeId);
    res.json({
      message: "Rating updated successfully",
      my_rating: Number(rating),
      overall_rating: summary.average_rating,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getStores, submitRating, modifyRating };