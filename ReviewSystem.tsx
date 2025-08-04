"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Star,
  ThumbsUp,
  MessageCircle,
  Flag,
  Heart,
  CheckCircle,
  Clock
} from "lucide-react";
import { formatDistance } from "date-fns";

interface Review {
  id: string;
  chefId: string;
  clientId: string;
  clientName: string;
  clientAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  bookingId: string;
  verified: boolean;
  helpful: number;
  photos?: string[];
  response?: {
    from: "chef" | "admin";
    message: string;
    date: string;
  };
}

interface ReviewSystemProps {
  chefId: string;
  reviews: Review[];
  onSubmitReview?: (review: Omit<Review, 'id' | 'date' | 'helpful'>) => void;
  canReview?: boolean;
  userBookingId?: string;
}

const StarRating = ({ rating, interactive = false, onRatingChange }: {
  rating: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-5 w-5 cursor-pointer transition-colors ${
            star <= (hoverRating || rating)
              ? "fill-mobichef-green mobichef-green"
              : "text-muted-foreground hover:text-mobichef-green"
          }`}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          onClick={() => interactive && onRatingChange && onRatingChange(star)}
        />
      ))}
    </div>
  );
};

const ReviewCard = ({ review, onHelpful, onReport }: {
  review: Review;
  onHelpful?: (reviewId: string) => void;
  onReport?: (reviewId: string) => void;
}) => {
  return (
    <Card className="mb-4">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <Avatar className="w-12 h-12">
            <AvatarImage src={review.clientAvatar} />
            <AvatarFallback>{review.clientName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <h4 className="font-semibold">{review.clientName}</h4>
                {review.verified && (
                  <Badge variant="secondary" className="text-xs">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                {formatDistance(new Date(review.date), new Date(), { addSuffix: true })}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <StarRating rating={review.rating} />
              <span className="text-sm font-medium">{review.rating}/5</span>
            </div>

            {review.title && (
              <h5 className="font-semibold">{review.title}</h5>
            )}

            <p className="text-muted-foreground leading-relaxed">{review.comment}</p>

            {review.photos && review.photos.length > 0 && (
              <div className="flex space-x-2">
                {review.photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`Review photo ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80"
                  />
                ))}
              </div>
            )}

            {review.response && (
              <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    Response from {review.response.from === "chef" ? "Chef" : "MobiChef"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatDistance(new Date(review.response.date), new Date(), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm">{review.response.message}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onHelpful && onHelpful(review.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  Helpful ({review.helpful})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Reply
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onReport && onReport(review.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Flag className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const WriteReviewForm = ({ chefId, onSubmit, onCancel }: {
  chefId: string;
  onSubmit: (review: any) => void;
  onCancel: () => void;
}) => {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0 || !comment.trim()) {
      alert("Please provide a rating and comment");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        chefId,
        rating,
        title,
        comment,
        clientId: "current_user_id", // Would come from auth context
        clientName: "Current User", // Would come from auth context
        bookingId: "booking_id", // Would be passed as prop
        verified: true
      });

      // Reset form
      setRating(0);
      setTitle("");
      setComment("");
      onCancel();
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Write a Review</CardTitle>
        <CardDescription>
          Share your experience with this chef to help other clients
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Rating *</label>
            <StarRating
              rating={rating}
              interactive
              onRatingChange={setRating}
            />
            {rating > 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                {rating === 1 ? "Poor" :
                 rating === 2 ? "Fair" :
                 rating === 3 ? "Good" :
                 rating === 4 ? "Very Good" : "Excellent"}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Review Title (Optional)
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 'Amazing culinary experience!'"
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
              maxLength={100}
            />
          </div>

          <div>
            <label htmlFor="comment" className="block text-sm font-medium mb-2">
              Your Review *
            </label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell others about your experience with this chef..."
              rows={4}
              required
              maxLength={1000}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {comment.length}/1000 characters
            </p>
          </div>

          <div className="flex space-x-4">
            <Button
              type="submit"
              disabled={isSubmitting || rating === 0 || !comment.trim()}
              className="bg-mobichef-green hover:bg-mobichef-green/90"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

const ReviewSummary = ({ reviews }: { reviews: Review[] }) => {
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
    : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map(rating =>
    reviews.filter(review => review.rating === rating).length
  );

  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold mobichef-green mb-2">
              {averageRating.toFixed(1)}
            </div>
            <StarRating rating={Math.round(averageRating)} />
            <p className="text-sm text-muted-foreground mt-2">
              Based on {totalReviews} review{totalReviews !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating, index) => (
              <div key={rating} className="flex items-center space-x-3">
                <span className="text-sm w-8">{rating} ★</span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-mobichef-green h-2 rounded-full"
                    style={{
                      width: totalReviews > 0 ? `${(ratingCounts[index] / totalReviews) * 100}%` : '0%'
                    }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">
                  {ratingCounts[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export function ReviewSystem({
  chefId,
  reviews,
  onSubmitReview,
  canReview = false,
  userBookingId
}: ReviewSystemProps) {
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest");

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case "highest":
        return b.rating - a.rating;
      case "lowest":
        return a.rating - b.rating;
      case "newest":
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const handleHelpful = (reviewId: string) => {
    // Implement helpful vote logic
    console.log("Marked helpful:", reviewId);
  };

  const handleReport = (reviewId: string) => {
    // Implement report logic
    console.log("Reported review:", reviewId);
  };

  const handleSubmitReview = async (reviewData: any) => {
    if (onSubmitReview) {
      await onSubmitReview(reviewData);
    }
  };

  return (
    <div className="space-y-6">
      <ReviewSummary reviews={reviews} />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="text-xl font-semibold">
          Customer Reviews ({reviews.length})
        </h3>

        <div className="flex space-x-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 border border-border rounded-md bg-background text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>

          {canReview && !showWriteReview && (
            <Button
              onClick={() => setShowWriteReview(true)}
              className="bg-mobichef-green hover:bg-mobichef-green/90"
            >
              Write Review
            </Button>
          )}
        </div>
      </div>

      {showWriteReview && (
        <WriteReviewForm
          chefId={chefId}
          onSubmit={handleSubmitReview}
          onCancel={() => setShowWriteReview(false)}
        />
      )}

      <div className="space-y-4">
        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onHelpful={handleHelpful}
              onReport={handleReport}
            />
          ))
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Star className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
              <p className="text-muted-foreground">
                Be the first to review this chef after your dining experience.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
