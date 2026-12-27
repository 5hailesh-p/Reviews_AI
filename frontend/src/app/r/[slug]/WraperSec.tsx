'use client'

import { useState } from "react"
import LogoCard from "./compo/LogoCard"
import StarSelect from "./compo/StarSelect"
import ReviewSec from "./compo/ReviewSec"

export default function WraperSec({ data,slug }: any) {
      console.log('wrapper')
    const [selectedRating, setSelectedRating] = useState<number>()
    return (
        <div>
            <LogoCard data={data} />
            <StarSelect selectedRating={selectedRating} setSelectedRating={setSelectedRating} />
            {selectedRating !==undefined && <ReviewSec selectedRating={selectedRating} slug={slug} />}
 
        </div>
    )
}
