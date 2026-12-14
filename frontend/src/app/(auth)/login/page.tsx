import { Metadata } from "next";
import LoginForm from "./LoginForm";
import { cookies } from "next/headers"; 


export const metadata: Metadata = {
    title: 'Review AI | Login',
}

 



export default async function page() {
 
    return (
        <div>
            <LoginForm />
        </div>
    )
}
