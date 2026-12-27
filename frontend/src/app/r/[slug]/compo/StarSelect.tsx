'use client'

import { useState } from "react"
import { Star } from "lucide-react"

export default function StarSelect({ selectedRating, setSelectedRating }: any) {
      console.log('star select')
    const [hoverRating, setHoverRating] = useState(0)
 
    const activeRating = hoverRating || selectedRating

    const ratingLabels: any = {
        1: '😞 Very Poor',

        2: '🙁 Needs Improvement',

        3: '😐 Average',

        4: '😊 Good Experience',

        5: '🤩 Excellent Experience!'
    }

    const handleSelectedRating = (star: number) => {
        setSelectedRating(star)
    }

    return (
        <div className="px-6 pb-8">

            <div className="text-center mb-7">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                    How was your experience?
                </h2>
            </div>

            <div
                className="flex items-center justify-center gap-3 sm:gap-4"
                onMouseLeave={() => setHoverRating(0)}
            >
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        aria-label={`${star} star rating`}
                        aria-pressed={selectedRating === star}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => handleSelectedRating(star)}
                        className={`size-12 sm:size-14 rounded-2xl border flex items-center justify-center transition-all duration-200 hover:scale-110
                            ${star <= activeRating
                                ? "bg-yellow-50 border-yellow-300 text-yellow-400"
                                : "bg-muted border-border text-muted-foreground"
                            }`}
                    >
                        <Star
                            className={`size-7 sm:size-8 stroke-[1.8] transition-all duration-200 ${star <= activeRating ? "fill-yellow-400 text-yellow-400" : ""
                                }`}
                        />
                    </button>
                ))}
            </div>

            <div className="text-center mt-5">
                <p className={`text-sm font-semibold ${activeRating ? "text-yellow-500" : "text-muted-foreground"
                    }`}>
                    {activeRating
                        ? ratingLabels[activeRating]
                        : "Select a star to rate your experience"
                    }
                </p>
            </div>

        </div>


    )
}
