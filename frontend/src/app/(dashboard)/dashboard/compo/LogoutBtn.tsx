'use client'
import { LogOut } from "lucide-react"
import { redirect } from "next/navigation"

interface logoutType {
  name?: string,
  className?: string
}
export default function LogoutBtn({ name, className }: logoutType) {

  const logoutNow = async () => {

    const res = await fetch('/api/auth/logout', { method: 'POST', })
      .then(r => r.json())
      .catch(err => console.log(err))

    if (res.success) {
      redirect('/')
    }


  }


  return (
    <>


      <button
        onClick={logoutNow}
        type="button"
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-all duration-200 hover:bg-destructive/10 active:scale-[0.98] ${className}`}
      >
        <LogOut
          size={18}
          className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        <span>{name}</span>
      </button>


    </>
  )
}
