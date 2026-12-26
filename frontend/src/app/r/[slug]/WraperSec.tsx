'use client'

import { useState } from "react"
import LogoCard from "./compo/LogoCard"
import StarSelect from "./compo/StarSelect"
import ReviewSec from "./compo/ReviewSec"

export default function WraperSec({ data,slug }: any) {
    const [selectedRating, setSelectedRating] = useState(0)
    return (
        <div>
            <LogoCard data={data} />
            <StarSelect selectedRating={selectedRating} setSelectedRating={setSelectedRating} />
            {selectedRating !==0 && <ReviewSec selectedRating={selectedRating} slug={slug} />}
 
        </div>
    )
}
