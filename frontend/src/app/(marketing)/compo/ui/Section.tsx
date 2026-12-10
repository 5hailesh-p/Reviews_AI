import Image from "next/image";
import { ReactNode } from "react";


interface SecProps {
    children: ReactNode,
    imgPath?: string,
    className?: string
}


export default function Section({ children, imgPath = '/home/img/hero.webp', className = '' }: SecProps) {
    return (
        <>
            <section className={`${className}`}>
                <div className="grid sm:grid-cols-2 align-center">
                    <div className="w-full">
                        {children}
                    </div>
                    <div className="w-full">
                        <Image src={imgPath} width='1024' height='100' alt="load image" />
                    </div>
                </div>
            </section>
        </>
    )
}
