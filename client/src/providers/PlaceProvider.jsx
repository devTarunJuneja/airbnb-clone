import { createContext } from 'react';
import { useProvidePlaces } from '../../hooks';

const initialState = {
  places: [],
  setPlaces: () => {},
  loading: true,
  setLoading: () => {},
  getReviews: async () => {},
  addReview: async () => {},
};

export const PlaceContext = createContext(initialState);

export const PlaceProvider = ({ children }) => {
  const allPlaces = useProvidePlaces();

  // Add review-related API helpers here
  const getReviews = async (placeId) => {
    const { data } = await allPlaces.axiosInstance.get(`/places/${placeId}/reviews`);
    return data.reviews || [];
  };

  const addReview = async (placeId, review) => {
    await allPlaces.axiosInstance.post(`/places/${placeId}/reviews`, review);
  };

  return (
    <PlaceContext.Provider
      value={{
        ...allPlaces,
        getReviews,
        addReview,
      }}
    >
      {children}
    </PlaceContext.Provider>
  );
};
