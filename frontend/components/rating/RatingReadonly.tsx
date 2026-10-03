"use client";

import { Rating } from "@smastrom/react-rating";
import { Star } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

interface RatingReadonlyProps {
  value: number;
}

export default function RatingReadonly({
  value,
}: RatingReadonlyProps) {
  return (
    <div className="w-20">
      <Rating
        value={value}
        readOnly
        itemStyles={{
          itemShapes: Star,
          activeFillColor: "#fbbf24",
          inactiveFillColor: "#d1d5db",
        }}
      />
    </div>
  );
}