const Booking = require('../models/Booking');
const Place = require('../models/Place');

// Books a place
exports.createBookings = async (req, res) => {
  try {
    const userData = req.user;
    const { place, checkIn, checkOut, numOfGuests, name, phone, price } =
      req.body;

    // Check place existence and availability
    const placeDoc = await Place.findById(place);
    if (!placeDoc || placeDoc.status === 'deleted') {
      return res.status(400).json({ message: 'Place not found or unavailable' });
    }

    if (placeDoc.status !== 'available') {
      return res.status(400).json({ message: 'Place already booked' });
    }

    // Create booking
    const booking = await Booking.create({
      user: userData.id,
      place,
      checkIn,
      checkOut,
      numOfGuests,
      name,
      phone,
      price,
    });

    // Mark place as booked (soft state)
    placeDoc.status = 'booked';
    await placeDoc.save();

    res.status(200).json({
      booking,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};

// Returns user specific bookings
exports.getBookings = async (req, res) => {
  try {
    const userData = req.user;
    if (!userData) {
      return res
        .status(401)
        .json({ error: 'You are not authorized to access this page!' });
    }

    const booking = await Booking.find({ user: userData.id }).populate('place')

    res
      .status(200).json({ booking, success: true })

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};
