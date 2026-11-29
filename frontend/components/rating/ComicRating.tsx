"use client";

import { useState } from "react";
import { Rating, Star } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { apiPath } from "@/api/apiUrl";

type RatingState = {
  value: number;
  rating_average: number;
  rating_count: number;
  rating_is_sample: boolean;
};

export default function ComicRating({
  comicId,
  average,
  count,
  isSample,
}: {
  comicId: number;
  average: number;
  count: number;
  isSample: boolean;
}) {
  const [rating, setRating] = useState<RatingState>({
    value: 0,
    rating_average: average,
    rating_count: count,
    rating_is_sample: isSample,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const openRating = async () => {
    setIsOpen((open) => !open);
    if (isOpen || rating.value) return;
    setIsLoading(true);
    setMessage("");
    try {
      const response = await fetch(apiPath(`comics/${comicId}/rating`), {
        credentials: "include",
        cache: "no-store",
      });
      if (response.status === 401) {
        setMessage("Sign in to rate");
        return;
      }
      if (!response.ok) throw new Error("Could not load your rating");
      setRating(await response.json());
    } catch {
      setMessage("Could not load rating");
    } finally {
      setIsLoading(false);
    }
  };

  const submitRating = async (value: number) => {
    setIsLoading(true);
    setMessage("");
    try {
      const response = await fetch(apiPath(`comics/${comicId}/rating`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ value }),
      });
      if (response.status === 401) {
        setMessage("Sign in to rate");
        return;
      }
      if (!response.ok) throw new Error("Could not save your rating");
      setRating(await response.json());
      setMessage("Your rating is saved");
    } catch {
      setMessage("Could not save rating");
    } finally {
      setIsLoading(false);
    }
  };

  const displayAverage = rating.rating_average || average;
  const displayCount = rating.rating_count || count;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <div className="w-[76px]">
          <Rating
            value={displayAverage}
            readOnly
            itemStyles={{
              itemShapes: Star,
              activeFillColor: "#fbbf24",
              inactiveFillColor: "#d1d5db",
            }}
          />
        </div>
        <span className="text-xs text-muted-foreground">
          {rating.rating_is_sample
            ? `Sample · ${displayAverage.toFixed(1)}`
            : displayCount
              ? `${displayAverage.toFixed(1)} · ${displayCount}`
              : "No ratings"}
        </span>
        <button
          type="button"
          onClick={openRating}
          aria-expanded={isOpen}
          className="ml-auto text-xs font-medium text-primary hover:underline"
        >
          {rating.value ? "Edit rating" : "Rate"}
        </button>
      </div>
      {isOpen && (
        <div className="mt-2 flex items-center gap-2" aria-label="Rate this comic">
          <div className="w-28">
            <Rating
              value={rating.value}
              onChange={submitRating}
              isDisabled={isLoading}
              itemStyles={{
                itemShapes: Star,
                activeFillColor: "#fbbf24",
                inactiveFillColor: "#d1d5db",
              }}
            />
          </div>
          <span role="status" className="text-xs text-muted-foreground">
            {isLoading ? "Saving…" : message || "Choose 1–5 stars"}
          </span>
        </div>
      )}
    </div>
  );
}
