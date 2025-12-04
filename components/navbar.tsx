"use client"

import Link from "next/link"
import { UserButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"

export function Navbar() {
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-primary">LearnBite</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost">Learn</Button>
            </Link>
            <Link href="/creator">
              <Button variant="ghost">Create</Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost">Profile</Button>
            </Link>
            <UserButton />
          </div>
        </div>
      </div>
    </nav>
  )
}
