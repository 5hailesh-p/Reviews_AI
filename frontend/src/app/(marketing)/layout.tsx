import { Footer } from "./compo/Footer"
import Header from "./compo/Header"


export default function layout({ children }: LayoutProps<'/'>) {
    return (
        <>
            <Header />
            <main>
                {children}
            </main>
            <Footer />
        </>
    )
}
