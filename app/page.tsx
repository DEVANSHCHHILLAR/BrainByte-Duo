import { SignedIn, SignedOut, RedirectToSignUp } from "@clerk/nextjs"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <>
      <SignedOut>
        <RedirectToSignUp />
      </SignedOut>
      <SignedIn>
        <div className="min-h-screen bg-background">
          <header className="border-b border-border">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="text-2xl font-bold text-primary">LearnBite</div>
              <div className="flex gap-4">
                <Link href="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <Link href="/creator">
                  <Button variant="outline">Create</Button>
                </Link>
              </div>
            </nav>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Welcome to LearnBite</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Master any skill with bite-sized lessons delivered like your favorite social media
              </p>
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Start Learning
                </Button>
              </Link>
            </div>
          </main>
        </div>
      </SignedIn>
    </>
  )
}
