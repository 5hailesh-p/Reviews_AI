import { ReactNode } from "react";


interface CProps {
    children: ReactNode,
    className?: string
}


export default function Container({ children, className = '' }: CProps) {
    return (
        <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8  ${className}`}>
            {children}
        </div>
    )
}
