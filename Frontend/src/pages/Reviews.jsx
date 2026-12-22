
import { useState } from "react";
import "../component/Reviews.css";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [success, setSuccess] = useState("");

  const emptyReview = {
    food: "",
    rating: 5,
    comment: "",
  };

  const [reviewForm, setReviewForm] = useState(emptyReview);

  const foodItems = [
    "Paneer Butter Masala",
    "Veg Biryani",
    "Margherita Pizza",
    "White Sauce Pasta",
    "Veg Burger",
    "Gajar Ka Halwa",
    "Chocolate Cake",
    "Fresh Salad",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setReviewForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRating = (rating) => {
    setReviewForm((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!reviewForm.food || !reviewForm.comment.trim()) {
      return;
    }

    if (editingId !== null) {
      setReviews((prev) =>
        prev.map((review) =>
          review.id === editingId
            ? {
                ...reviewForm,
                id: editingId,
                date: review.date,
              }
            : review
        )
      );

      setSuccess("Your review has been updated!");
    } else {
      const newReview = {
        ...reviewForm,
        id: Date.now(),
        date: new Date().toLocaleDateString("en-IN"),
      };

      setReviews((prev) => [newReview, ...prev]);
      setSuccess("Thank you! Your review has been submitted.");
    }

    setReviewForm({ ...emptyReview });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (review) => {
    setReviewForm({
      food: review.food,
      rating: review.rating,
      comment: review.comment,
    });

    setEditingId(review.id);
    setShowForm(true);
    setSuccess("");
  };

  const handleDelete = (id) => {
    setReviews((prev) =>
      prev.filter((review) => review.id !== id)
    );
  };

  const handleCancel = () => {
    setReviewForm({ ...emptyReview });
    setEditingId(null);
    setShowForm(false);
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  const renderStars = (rating) => {
    return (
      <span className="ReviewStars">
        {"★".repeat(Number(rating))}
        <span className="EmptyStars">
          {"★".repeat(5 - Number(rating))}
        </span>
      </span>
    );
  };

  return (
    <div className="ReviewsPage">
      <div className="ReviewsContainer">

        {/* HEADING */}
        <div className="ReviewsHeading">
          <span>YOUR FOOD EXPERIENCE</span>
          <h1>My Reviews & Ratings</h1>
          <p>
            Share your experience and help others discover
            their next favourite meal.
          </p>
        </div>

        {/* RATING SUMMARY */}
        <div className="ReviewSummary">

          <div className="SummaryBox">
            <h2>{averageRating}</h2>
            {renderStars(Math.round(Number(averageRating)))}
            <p>Average Rating Given</p>
          </div>

          <div className="SummaryDivider"></div>

          <div className="SummaryBox">
            <h2>{reviews.length}</h2>
            <p>Total Reviews</p>
          </div>

          <div className="SummaryDivider"></div>

          <div className="SummaryBox">
            <h2>⭐</h2>
            <p>Your FoodieHub Feedback</p>
          </div>

        </div>

        {/* REVIEW ACTION */}
        <div className="ReviewsSectionHeader">
          <div>
            <h2>Your Reviews</h2>
            <p>All your food feedback in one place.</p>
          </div>

          {!showForm && (
            <button
              className="WriteReviewBtn"
              onClick={() => {
                setReviewForm({ ...emptyReview });
                setEditingId(null);
                setShowForm(true);
                setSuccess("");
              }}
            >
              + Write a Review
            </button>
          )}
        </div>

        {/* REVIEW FORM */}
        {showForm && (
          <form
            className="ReviewForm"
            onSubmit={handleSubmit}
          >
            <h3>
              {editingId !== null
                ? "Edit Your Review"
                : "Share Your Experience"}
            </h3>

            <div className="ReviewFormFields">

              <div className="ReviewField">
                <label>Select Food Item *</label>

                <select
                  name="food"
                  value={reviewForm.food}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a food item</option>

                  {foodItems.map((food) => (
                    <option key={food} value={food}>
                      {food}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ReviewField">
                <label>Your Rating *</label>

                <div className="RatingSelector">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={
                        star <= reviewForm.rating
                          ? "RatingStar Active"
                          : "RatingStar"
                      }
                      onClick={() => handleRating(star)}
                      aria-label={`Rate ${star} stars`}
                    >
                      ★
                    </button>
                  ))}

                  <span>{reviewForm.rating}/5</span>
                </div>
              </div>

              <div className="ReviewField ReviewFullWidth">
                <label>Write Your Review *</label>

                <textarea
                  name="comment"
                  value={reviewForm.comment}
                  onChange={handleChange}
                  placeholder="Tell us about the taste, quality, packaging and your overall experience..."
                  rows={5}
                  maxLength={500}
                  required
                />

                <span className="CharacterCount">
                  {reviewForm.comment.length}/500 characters
                </span>
              </div>

            </div>

            <div className="ReviewFormActions">
              <button
                type="button"
                className="ReviewCancelBtn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="ReviewSubmitBtn"
              >
                {editingId !== null
                  ? "Update Review"
                  : "Submit Review"}
              </button>
            </div>
          </form>
        )}

        {success && (
          <p className="ReviewSuccess">✓ {success}</p>
        )}

        {/* REVIEW LIST */}
        <div className="ReviewsList">

          {reviews.length === 0 && !showForm && (
            <div className="NoReviews">
              <div>⭐</div>
              <h3>No Reviews Yet</h3>
              <p>
                You haven't shared your food experience yet.
                Order something delicious and tell us what you think!
              </p>

              <button
                className="WriteReviewBtn"
                onClick={() => setShowForm(true)}
              >
                Write Your First Review
              </button>
            </div>
          )}

          {reviews.map((review) => (
            <div className="ReviewCard" key={review.id}>

              <div className="ReviewCardTop">
                <div>
                  <h3>{review.food}</h3>
                  {renderStars(review.rating)}
                </div>

                <span className="ReviewDate">
                  {review.date}
                </span>
              </div>

              <p className="ReviewComment">
                {review.comment}
              </p>

              <div className="ReviewCardActions">
                <button onClick={() => handleEdit(review)}>
                  Edit Review
                </button>

                <button
                  className="DeleteReviewBtn"
                  onClick={() => handleDelete(review.id)}
                >
                  Delete Review
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Reviews;
