'use client'

import { useState } from "react"
import Sidebar from "./Sidebar";
import Header from "./Header";

interface WrapSecType {
  plan: any,
  user: any,
  children: React.ReactNode
}

export default function WrapSec({ plan, user, children }: WrapSecType) { 
  const [sidebar, setSidebar] = useState(false);

  return (
    <div className="min-h-screen bg-background">

      <Sidebar open={sidebar} onClose={() => setSidebar(false)} />
      <main className="min-h-screen lg:pl-64">
        <Header user={user} plan={plan} onMenuClick={() => setSidebar(true)} />
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </main>
    </div>
  )
}
