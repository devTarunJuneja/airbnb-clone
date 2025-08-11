const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  photos: [{ type: String }],
  description: {
    type: String,
  },
  perks: [{ type: String }],
  extraInfo: {
    type: String,
  },
  maxGuests: {
    type: Number,
  },
  price: {
    type: Number,
  },
  // new status field to indicate availability / booking / deletion
  status: {
    type: String,
    enum: ["available", "booked", "deleted"],
    default: "available",
  },
},
{
  timestamps: true,
});

const Place = mongoose.model("Place", placeSchema);

module.exports = Place;
