import { Footer } from "./compo/Footer"
import Header from "./compo/Header"
import Provider from "../components/providers/theme-provider"


export default function layout({ children }: LayoutProps<'/'>) {
    return (
        <>
            <Provider>
                <Header />
                <div>{children}</div>
                <Footer />
            </Provider>
        </>
    )
}
