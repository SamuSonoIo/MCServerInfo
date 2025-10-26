"use client"

import { UserButton } from "@daveyplate/better-auth-ui"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-background">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-lg font-semibold text-foreground">
            Next Template
          </Link>

          <UserButton />
        </div>
      </div>
    </nav>
  )
}

