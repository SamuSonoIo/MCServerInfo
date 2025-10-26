"use client"

import { UserButton } from "@daveyplate/better-auth-ui"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-lg font-semibold text-foreground hover:text-foreground/80 transition-colors">
            Next Template
          </Link>

          <UserButton />
        </div>
      </div>
    </nav>
  )
}

