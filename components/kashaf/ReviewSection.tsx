// ReviewSection - Kashaf
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const MOCK_REVIEWS = [
  { id: 1, name: "Ali Hassan", rating: 4.8, text: "Very safe and clean hostel, 5 min walk from campus." },
  { id: 2, name: "Ayesha Khan", rating: 4.5, text: "Owner is responsive, food is decent and Wi‑Fi is reliable." },
  { id: 3, name: "Bilal Ahmed", rating: 4.2, text: "Quiet environment for studying, occasional water issues." }
];

export function ReviewSection() {
  const avgRating =
    MOCK_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / MOCK_REVIEWS.length;
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  return (
    <Card>
      <CardHeader className="flex items-center justify-between gap-4">
        <div>
          <CardTitle>Student reviews</CardTitle>
          <p className="text-sm text-slate-500">
            {avgRating.toFixed(1)}★ average from {MOCK_REVIEWS.length} reviews
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">Write a review</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share your experience</DialogTitle>
              <DialogDescription>
                Help other students decide by leaving an honest review.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="space-y-1 text-sm">
                <p className="font-medium text-slate-700">Rating</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={star <= rating ? "text-yellow-400 text-xl" : "text-slate-300 text-xl"}
                    >
                      ★
                    </button>
                  ))}
                  <span className="ml-2 text-xs text-slate-500">{rating} / 5</span>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <p className="font-medium text-slate-700">Review</p>
                <Textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share something helpful for other students..."
                />
              </div>
              <Button className="w-full" disabled={!comment.trim()}>
                Submit review
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="space-y-3">
        {MOCK_REVIEWS.map((review) => (
          <div
            key={review.id}
            className="rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-800">{review.name}</p>
              <p className="text-xs font-semibold text-yellow-500">
                ⭐ {review.rating.toFixed(1)}
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-600">{review.text}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

