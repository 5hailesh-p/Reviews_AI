import { getCurrentUser } from "@/lib/dal";
import LogoutBtn from "./compo/LogoutBtn";
import { redirect } from "next/navigation";
export default async function layout({ children }: LayoutProps<'/dashboard'>) {

    const res = await getCurrentUser();
    if (!res.success) {
        // redirect('/login')
    }

    const user = res.data.user





    return (

        <>
            <div className="flex justify-between items-center px-4 ">
                <h2>Dashboard {user.email} </h2>
                <LogoutBtn />
            </div>
            {children}
        </>
    )
}
