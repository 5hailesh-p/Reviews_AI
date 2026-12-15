// import { getCurrentUser } from "@/lib/dal";
import LogoutBtn from "./compo/LogoutBtn";
import { redirect } from "next/navigation";
export default async function layout({ children }: LayoutProps<'/dashboard'>) {

    // const user = await getCurrentUser();
    // if(!user.success){
    //     redirect('/login')
    // }
    // const data = user.data
    // console.log(user)
    




    return (

        <>
            <div className="flex justify-between items-center px-4 ">
                <h2>Dashboard {/*data?.user?.email*/}</h2>
                <LogoutBtn />
            </div>
            {children}
        </>
    )
}
