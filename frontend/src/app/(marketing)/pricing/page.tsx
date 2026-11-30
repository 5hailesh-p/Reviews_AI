import { Metadata } from "next"

export const metadata:Metadata={
    title:'Pricing'
}
export default function page() {
    return (
        <div>
            <h3 className="text-light text-2xl">
                Pricing
            </h3>
        </div>
    )
}
