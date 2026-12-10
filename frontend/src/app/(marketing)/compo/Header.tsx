
import Link from "next/link";
import ToggleMode from "./ui/ToggleMode";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="w-full border-b border-border bg-background sticky top-0">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <span className="text-xl font-bold">AI</span>
          </div>

          <span className="text-xl font-bold tracking-tight text-foreground">
            Reviewer<span className="text-primary">.</span>
          </span>
        </Link>


        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ToggleMode />
          <Link
            href="/login"
            className="hidden text-sm font-semibold text-foreground hover:text-primary sm:block"
          >
            Sign in
          </Link>

          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Get Started
          </Link>
        </div>

      </nav>
    </header>
  );
}
