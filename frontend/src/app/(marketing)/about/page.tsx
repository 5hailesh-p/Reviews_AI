
import { Metadata } from "next"

export const metadata:Metadata={
    title:'About'
}
export default function page() {
  return (
    <div>
      <h3 className="text-light text-2xl">
        About Page
      </h3>
    </div>
  )
}
