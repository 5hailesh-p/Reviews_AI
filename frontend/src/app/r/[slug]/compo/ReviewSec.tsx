'use client'

import { useRef, useState } from 'react'
import {
    ArrowRight,
    ChevronRight,
    RefreshCw,
    Sparkles,
    Check,
    PencilLine
} from 'lucide-react'

interface Review {
    title: string
    description: string
}

export default async function ReviewSec({ selectedRating, params }: any) {
    const sliderRef = useRef<HTMLDivElement>(null)

    const [selectedReview, setSelectedReview] = useState<string>('')
    const [reviews, setReviews] = useState<Review[]>([])
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    const { slug } = await params;
    const ratingLabels: Record<number, string> = {
        1: '😞 Very Poor',

        2: '🙁 Needs Improvement',

        3: '😐 Average',

        4: '😊 Good Experience',

        5: '🤩 Excellent Experience!'
    }
    const body = {
        rating: selectedRating,
        experience: ratingLabels[selectedRating],
        previous: []
    }


    const res = await fetch(`${process.env.BACKEND_BASE_URL}/public/businesses/${slug}/generate/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'applicatoin/json'
        },
        body: JSON.stringify(body)
    })

    if (!res.ok) {
        console.log(res)
    }

    console.log(await res.json())





    const selectReview = (review: Review, index: number) => {
        setSelectedReview(review.description)
        setSelectedIndex(index)

        const card = sliderRef.current?.children[index] as HTMLElement | undefined

        card?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        })
    }

    return (
        <div className="space-y-6 max-w-md mx-auto">

            {/* SECTION HEADER */}

            <div className="flex items-center justify-between">

                <div>
                    <h3 className="text-lg font-bold text-foreground">
                        Choose your review
                    </h3>

                    <p className="text-sm text-muted-foreground mt-1">
                        Swipe and select your favourite.
                    </p>
                </div>


                <button
                    type="button"
                    onClick={() => alert('refreshed')}
                    className="size-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0"
                >
                    <RefreshCw className="size-5" />
                </button>

            </div>



            <div
                ref={sliderRef}
                className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >

                {reviews.map((review, index) => {

                    const isSelected = selectedIndex === index

                    return (
                        <button
                            key={index}
                            type="button"
                            onClick={() => selectReview(review, index)}
                            className={`
                                relative shrink-0 w-[82%] sm:w-[75%]
                                snap-center text-left p-4 rounded-2xl
                                border transition-all duration-300
                                ${isSelected
                                    ? 'border-primary bg-secondary shadow-sm'
                                    : 'border-border bg-background hover:border-primary/50'
                                }
                            `}
                        >

                            <div className="flex items-center justify-between mb-4">

                                <span className="text-xs font-bold text-primary">
                                    OPTION 0{index + 1}
                                </span>

                                <div className={`
                                    size-6 rounded-full border flex items-center justify-center
                                    ${isSelected
                                        ? 'bg-primary border-primary text-primary-foreground'
                                        : 'border-border text-transparent'
                                    }
                                `}>
                                    <Check className="size-3.5" />
                                </div>

                            </div>

                            <h4 className="text-sm font-bold text-foreground mb-2">
                                {review.title}
                            </h4>

                            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                                {review.description}
                            </p>

                            <div className="flex items-center gap-2 mt-5 text-xs font-semibold text-primary">
                                {isSelected ? 'Selected review' : 'Use this review'}
                                <ArrowRight className="size-3.5" />
                            </div>

                        </button>
                    )
                })}

            </div>



            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ChevronRight className="size-3 rotate-180" />
                Swipe to explore suggestions
                <ChevronRight className="size-3" />
            </div>



            {selectedIndex !== null && (

                <div className="border border-primary/30 bg-secondary/40 rounded-2xl p-4 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">

                    <div className="flex items-center justify-between gap-2">

                        <div className="flex items-center gap-2">

                            <div className="size-9 rounded-xl bg-secondary flex items-center justify-center text-primary">
                                <PencilLine className="size-4" />
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-foreground">
                                    Your review
                                </h4>

                                <p className="text-xs text-muted-foreground">
                                    Edit before publishing
                                </p>
                            </div>

                        </div>

                        <span className="text-xs font-semibold text-primary">
                            Option 0{selectedIndex + 1}
                        </span>

                    </div>

                    <textarea
                        value={selectedReview}
                        onChange={(e) => setSelectedReview(e.target.value)}
                        rows={5}
                        maxLength={5000}
                        placeholder="Write your experience..."
                        className="w-full resize-none rounded-xl border border-input bg-background p-4 text-sm text-foreground leading-relaxed outline-none focus:ring-2 focus:ring-ring transition"
                    />

                    <div className="flex items-center justify-between">

                        <p className="text-xs text-muted-foreground">
                            Your words, your experience.
                        </p>

                        <p className="text-xs text-muted-foreground tabular-nums">
                            {selectedReview.length}/5000
                        </p>

                    </div>

                </div>

            )}



            <button
                type="button"
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-secondary text-secondary-foreground py-3.5 text-sm font-semibold hover:bg-accent transition-colors"
            >
                <Sparkles className="size-4" />
                Choose this One
            </button>

            <p className="text-xs text-muted-foreground text-center">
                Choose a suggestion that genuinely reflects your experience.
            </p>

        </div>
    )
}
