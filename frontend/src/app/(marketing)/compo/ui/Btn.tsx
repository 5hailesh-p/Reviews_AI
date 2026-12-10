
import { ButtonHTMLAttributes, ReactNode } from "react"

type BtnVariant = 'primary' | 'secondary' | 'outline'
type BtnSize = 'sm' | 'md' | 'lg'

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode,
  className?: string,
  variant?: BtnVariant,
  size?: BtnSize,

}


export default function Btn({ children, className = '', variant = 'primary', size = 'md', ...props }: BtnProps) {


  const variants: Record<BtnVariant, string> = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  const sizes: Record<BtnSize, string> = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-7 py-4 text-lg",
  }


  return (
    <button className={`${className} ${variants[variant]} ${sizes[size]} inline-flex items-center justify-center rounded-lg font-medium transition-colors`} {...props}>
      {children}
    </button>
  )
}
