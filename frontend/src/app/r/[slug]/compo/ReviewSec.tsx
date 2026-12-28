'use client'

import { useEffect, useRef, useState } from 'react'
import {
    ArrowRight,
    ChevronRight,
    RefreshCw,
    Sparkles,
    Check,
    PencilLine
} from 'lucide-react'
import { toast } from 'sonner'
import { redirect } from 'next/navigation'



export default function ReviewSec({ selectedRating, slug }: any) {

    // const toastId = toast.loading('Processing...');
    const sliderRef = useRef<HTMLDivElement>(null)
    const hasFetched = useRef(false)
    const [selectedReview, setSelectedReview] = useState<string>('')
    const [reGen, setreGen] = useState<boolean>(false)
    const [reGenBtn, setreGenBtn] = useState<boolean>(false)
    const [reviews, setReviews] = useState<string[]>([])
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
    const [acivityId, setAcivityId] = useState<number | null>(null)

    // console.log('review sec')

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
        previous: reviews
    }


    useEffect(() => {

        if (hasFetched.current) return
        setreGenBtn(true)

        hasFetched.current = true
        const getData = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BUSINESS_URL}/${slug}/generate/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            })

            if (!res.ok || res.status === 403) {
                toast.warning('Today limit Exceeded', { id: 1 })
                return redirect('/')
            }
             
            const data = await res.json()
            if (!!data.suggestions) {
                setReviews(data.suggestions)
                setAcivityId(data.activity_id)
                setreGenBtn(false)
                toast.success('Successfully Done', { id: 1 })
            }

        }

        setTimeout(() => getData(), 1000)


    }, [selectedRating, reGen])


    const selectReview = (review: string, index: number) => {
        setSelectedReview(review)
        setSelectedIndex(index)

        const card = sliderRef.current?.children[index] as HTMLElement | undefined

        card?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        })
    }

    const handleChoose = async () => {

        if (selectedIndex === null) {

            return toast.error('Select one review option', { id: 1 })
        }
        if (selectedReview.length <= 10) {
            toast.error('Edited review should be 10 characters ', { id: 1 })
            return
        }
        const body = {
            activity_id: acivityId,
            review: selectedReview,
            suggestion: reviews[selectedIndex]
        }
        const res = await fetch(`${process.env.NEXT_PUBLIC_BUSINESS_URL}/${slug}/select/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body)
        })
        if (!res.ok) {
            toast.error('Something went wrong click on refresh icon', { id: 1 })
            console.log(res)
        }
        const data = await res.json()

        if (!data.redirect_url) {
            toast.error('Something went wrong Retry', { id: 1 })
            return
        }

        navigator.clipboard.writeText(selectedReview)
        toast.success('Coppied ! ', { id: 1 })

        openReviewPopup(data.redirect_url);

 
    }

    function openReviewPopup(reviewUrl: string) {
        const width = 550;
        const height = 650;
 
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 2;

        const features = [
            `width=${width}`,
            `height=${height}`,
            `left=${Math.max(0, left)}`,
            `top=${Math.max(0, top)}`,
            'popup=yes',
            'scrollbars=yes',
            'resizable=yes',
            'noopener',
            'noreferrer',
        ].join(',');

        const popup = window.open(reviewUrl, 'googleReviewPopup', features);
 
        if (!popup) {
            window.open(reviewUrl, '_blank', 'noopener,noreferrer');
        }
    }
    return (
        <div className="space-y-6 max-w-md mx-auto">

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
                    disabled={reGenBtn}
                    onClick={() => { hasFetched.current = false; setreGen(!reGen) }}
                    className={`size-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200
                    ${reGenBtn
                            ? 'bg-secondary/60 text-muted-foreground cursor-not-allowed opacity-70'
                            : 'bg-secondary text-primary hover:bg-accent cursor-pointer'
                        }`}
                >
                    <RefreshCw className={`size-5 ${reGenBtn ? 'animate-spin' : ''}`} />
                </button>

            </div>



            <div
                ref={sliderRef}
                className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >

                {reviews.length > 0 ? reviews.map((review, index) => {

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

                            {/* <h4 className="text-sm font-bold text-foreground mb-2">
                                {review.title}
                            </h4> */}

                            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                                {review}
                            </p>

                            <div className="flex items-center gap-2 mt-5 text-xs font-semibold text-primary">
                                {isSelected ? 'Selected review' : 'Use this review'}
                                <ArrowRight className="size-3.5" />
                            </div>

                        </button>
                    )
                })
                    : (<div className="flex gap-3 overflow-hidden pb-3 -mx-6 px-6 animate-pulse">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="shrink-0 w-[82%] sm:w-[75%] p-4 rounded-2xl border border-border bg-background"
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-3 w-20 rounded bg-muted" />
                                    <div className="size-6 rounded-full bg-muted" />
                                </div>

                                {/* Review content */}
                                <div className="space-y-3">
                                    <div className="h-3 w-full rounded bg-muted" />
                                    <div className="h-3 w-full rounded bg-muted" />
                                    <div className="h-3 w-[90%] rounded bg-muted" />
                                    <div className="h-3 w-[75%] rounded bg-muted" />
                                </div>

                                {/* Footer */}
                                <div className="flex items-center gap-2 mt-5">
                                    <div className="h-3 w-24 rounded bg-muted" />
                                    <div className="size-3 rounded bg-muted" />
                                </div>
                            </div>
                        ))}
                    </div>)

                }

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
                disabled={reGenBtn}
                onClick={handleChoose}
                className={`w-full flex items-center justify-center gap-2 rounded-xl border border-primary/30 py-3.5 text-sm font-semibold transition-colors
                ${reGenBtn
                        ? 'bg-secondary/60 text-muted-foreground cursor-not-allowed opacity-70'
                        : 'bg-secondary text-secondary-foreground hover:bg-accent'
                    }`}>
                {reGenBtn ? (
                    <>
                        <RefreshCw className="size-4 animate-spin" />
                        Please wait...
                    </>
                ) : (
                    <>
                        <Sparkles className="size-4" />
                        Choose this One
                    </>
                )}
            </button>

            <p className="text-xs text-muted-foreground text-center">
                Choose a suggestion that genuinely reflects your experience.
            </p>

        </div>
    )
}
