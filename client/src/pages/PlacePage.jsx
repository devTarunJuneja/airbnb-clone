import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '@/utils/axios';
import Spinner from '@/components/ui/Spinner';
import AddressLink from '@/components/ui/AddressLink';
import BookingWidget from '@/components/ui/BookingWidget';
import PlaceGallery from '@/components/ui/PlaceGallery';
import PerksWidget from '@/components/ui/PerksWidget';

const PlacePage = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchPlace = async () => {
    const { data } = await axiosInstance.get(`/places/${id}`);
    setPlace(data.place);
  };

  const fetchReviews = async () => {
    const { data } = await axiosInstance.get(`/places/${id}/reviews`);
    setReviews(data.reviews || []);
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([fetchPlace(), fetchReviews()]).finally(() => setLoading(false));
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.comment.trim()) return;
    setSubmitting(true);
    try {
      await axiosInstance.post(`/places/${id}/reviews`, newReview);
      setNewReview({ rating: 5, comment: '' });
      fetchReviews(); // Refresh review list after submit
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner />;
  if (!place) return null;

  return (
    <div className="mt-4 overflow-x-hidden px-8 pt-20">
      <h1 className="text-3xl">{place.title}</h1>
      <AddressLink placeAddress={place.address} />
      <PlaceGallery place={place} />

      <div className="mt-8 mb-8 grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr]">
        <div>
          <div className="my-4">
            <h2 className="text-2xl font-semibold">Description</h2>
            {place.description}
          </div>
          Max number of guests: {place.maxGuests}
          <PerksWidget perks={place?.perks} />
        </div>
        <div>
          <BookingWidget place={place} />
        </div>
      </div>

      {/* Review Section */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-4">Reviews</h2>

        <form onSubmit={handleReviewSubmit} className="mb-6 space-y-4">
          <div>
            <label className="block mb-1">Rating:</label>
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
              className="border rounded px-3 py-2"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Star{r > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-1">Comment:</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              className="border rounded w-full px-3 py-2"
              rows="3"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="bg-primary text-white py-2 px-4 rounded"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>

        <div className="space-y-4">
          {reviews.length > 0 ? (
            reviews.map((rev) => (
              <div key={rev._id} className="border p-4 rounded">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{rev.user?.name || 'Anonymous'}</span>
                  <span className="text-yellow-500">⭐ {rev.rating}</span>
                </div>
                <p className="mt-2">{rev.comment}</p>
              </div>
            ))
          ) : (
            <p>No reviews yet. Be the first!</p>
          )}
        </div>
      </div>

      <div className="-mx-8 border-t bg-white px-8 py-8 mt-10">
        <div>
          <h2 className="mt-4 text-2xl font-semibold">Extra Info</h2>
        </div>
        <div className="mb-4 mt-2 text-sm leading-5 text-gray-700">{place.extraInfo}</div>
      </div>
    </div>
  );
};

export default PlacePage;
