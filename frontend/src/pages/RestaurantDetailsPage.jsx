import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  MapPin,
  Star,
  Utensils,
  RefreshCw,
  Send,
} from "lucide-react";

import { getRestaurantById } from "../services/restaurantService";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

const RestaurantDetailsPage = () => {
  const { id } = useParams();
  const { token, isAuthenticated } = useAuth();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchRestaurant = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getRestaurantById(id);
      setRestaurant(result.data);
    } catch (err) {
      setError(err.message || "Failed to load restaurant details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");

    const trimmedComment = comment.trim();

    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
      setReviewError("Please select a rating between 1 and 5.");
      return;
    }

    if (trimmedComment.length < 3) {
      setReviewError("Your review must contain at least 3 characters.");
      return;
    }

    if (trimmedComment.length > 1000) {
      setReviewError("Your review cannot exceed 1000 characters.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`${API_URL}/reviews/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: Number(rating),
          comment: trimmedComment,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit your review.");
      }

      const newReview = result.data;

      setRestaurant((previous) => ({
        ...previous,
        reviews: [newReview, ...(previous.reviews || [])],
      }));

      setComment("");
      setRating(5);
    } catch (err) {
      setReviewError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-300">
          Loading restaurant details...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4 dark:bg-gray-950">
        <p className="text-center text-red-600 dark:text-red-400">{error}</p>

        <button
          onClick={fetchRestaurant}
          className="flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-white hover:bg-orange-700"
        >
          <RefreshCw size={17} />
          Try again
        </button>

        <Link to="/" className="text-sm text-orange-600 hover:underline">
          Back to restaurants
        </Link>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-300">
          Restaurant not found.
        </p>
      </div>
    );
  }

  const reviews = restaurant.reviews || [];

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-orange-600 dark:text-gray-300"
        >
          <ArrowLeft size={18} />
          Back to restaurants
        </Link>

        {/* Restaurant information */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {restaurant.image && (
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="h-56 w-full object-cover sm:h-72"
            />
          )}

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                  {restaurant.name}
                </h1>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {restaurant.cuisines?.join(", ")}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  restaurant.isOpen
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {restaurant.isOpen ? "Open now" : "Closed"}
              </span>
            </div>

            <p className="mt-5 leading-7 text-gray-600 dark:text-gray-300">
              {restaurant.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <Star size={18} className="text-yellow-500" />
                {restaurant.rating ?? "N/A"} rating
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <Clock size={18} className="text-orange-600" />
                {restaurant.deliveryTime} min
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <Utensils size={18} className="text-orange-600" />
                {restaurant.priceTier}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <MapPin size={18} className="text-orange-600" />
                {restaurant.location ||
                  restaurant.address ||
                  "Location unavailable"}
              </div>
            </div>

            {restaurant.dietaryOptions?.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">
                  Dietary options
                </h2>

                <div className="flex flex-wrap gap-2">
                  {restaurant.dietaryOptions.map((option) => (
                    <span
                      key={option}
                      className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Customer reviews */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Customer reviews ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <p className="mt-4 rounded-xl border border-gray-200 bg-white p-5 text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
              No reviews yet. Be the first to review this restaurant.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {reviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {review.user?.name || "Customer"}
                    </h3>

                    <div className="flex items-center gap-1 text-sm text-yellow-500">
                      <Star size={16} />
                      {review.rating}/5
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {review.comment}
                  </p>

                  {review.createdAt && (
                    <p className="mt-3 text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Review form */}
        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-7">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Write a review
          </h2>

          {!isAuthenticated ? (
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              Please{" "}
              <Link
                to="/login"
                className="font-semibold text-orange-600 hover:underline"
              >
                log in
              </Link>{" "}
              to write a review.
            </p>
          ) : (
            <form onSubmit={handleReviewSubmit} className="mt-5 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Your rating
                </label>

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`Rate ${value} out of 5`}
                      aria-pressed={rating === value}
                      className="rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <Star
                        size={27}
                        className={
                          value <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Your review
                </label>

                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  maxLength={1000}
                  placeholder="Share your experience with this restaurant..."
                  className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                />

                <p className="mt-1 text-right text-xs text-gray-400">
                  {comment.length}/1000
                </p>
              </div>

              {reviewError && (
                <p
                  role="alert"
                  className="text-sm text-red-600 dark:text-red-400"
                >
                  {reviewError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send size={17} />
                {submitting ? "Submitting..." : "Submit review"}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default RestaurantDetailsPage;
