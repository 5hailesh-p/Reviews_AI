import { Metadata } from "next" 
import SignupForm from "./SignupForm"


export const metadata: Metadata = {
    title: 'Review AI | Registration',
}


export default function page() {
    return (
        <>  
        <SignupForm/>
        </>
    )
}
