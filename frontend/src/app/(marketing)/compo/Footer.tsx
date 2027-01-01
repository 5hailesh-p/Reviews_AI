
import Link from "next/link";
import { Sparkles, ArrowUpRight, Mail, MapPin, } from "lucide-react";
import Image from "next/image";
import { EMAIL, LOGO, SITE_NAME } from "@/lib/constant";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "Get Started", href: "/register" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">


        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">

          <div className="lg:col-span-2">

            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary-foreground">
                {LOGO ? (
                  <Image
                    src={LOGO}
                    alt={SITE_NAME ?? "Review AI"}
                    width={40}
                    height={40}
                    className="size-full rounded-xl object-contain"
                  />
                ) : (
                  <span className="text-xl font-bold">AI</span>
                )}
              </div>

              <span className="text-xl font-bold tracking-tight text-foreground">
                {SITE_NAME ?? 'Review AI'}<span className="text-primary">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              Make it easier for happy customers to share
              their experiences. Use AI-powered review
              suggestions to build trust and grow your
              business online.
            </p>
 
            <div className="mt-6 space-y-3">

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail size={17} />
                {EMAIL}
              </a>

            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-5 text-sm font-semibold text-foreground">
                {heading}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-7 sm:flex-row">

          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE_NAME ?? 'Review AI'} . All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground hover:text-primary"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-muted-foreground hover:text-primary"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
            >
              Contact
              <ArrowUpRight size={13} />
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
