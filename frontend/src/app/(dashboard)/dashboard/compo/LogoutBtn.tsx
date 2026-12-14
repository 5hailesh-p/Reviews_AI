'use client'
import { LogOut } from "lucide-react"
import { redirect } from "next/navigation"

export default function LogoutBtn() {

  const logoutNow = async () => { 

    const res = await fetch('/api/auth/logout',{method:'POST',})
    .then(r=>r.json())
    .catch(err=>console.log(err))

    if(res.success){
      redirect('/')
    } 


  }


  return (
    <>

      <button
        onClick={logoutNow}
        type="button"
        className="flex w-full items-center max-w-32 justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
        <LogOut size={17} /> <span>Logout</span>
      </button>

    </>
  )
}
