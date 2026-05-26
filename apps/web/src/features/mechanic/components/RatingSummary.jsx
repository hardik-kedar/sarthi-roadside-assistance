import { Star } from "lucide-react";

import Card from "../../../components/ui/Card";

export default function RatingSummary({ rating = 4.8, count = 128 }) {
  return (
    <Card>
      <div className="flex items-center gap-2 text-[#FF9F0A]">
        <Star fill="currentColor" />
        <span className="text-4xl font-black">{rating}</span>
      </div>
      <p className="mt-2 text-sm text-white/45">{count} verified reviews</p>
      <div className="mt-5 space-y-2">
        {[5, 4, 3].map((score, index) => (
          <div key={score} className="flex items-center gap-3 text-sm">
            <span>{score}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#FF9F0A]" style={{ width: `${90 - index * 22}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
