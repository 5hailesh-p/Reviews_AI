import { getCurrentUser } from "@/lib/dal";
import WrapSec from "./compo/WrapSec";
export default async function layout({ children }: LayoutProps<'/dashboard'>) {


    const res = await getCurrentUser();

    const user = res.data.user || 'user ';
    const plan = res.data.plan;



    return (

        <>
            <WrapSec user={user} plan={plan}>

                {children}
            </WrapSec>

        </>
    )
}
