"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UploadForm } from "@/components/upload-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Eye, ThumbsUp, Users } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { SignedIn } from "@clerk/nextjs"

interface CreatorReel {
  id: string
  title: string
  views: number
  likes: number
  completions: number
  status: "published" | "draft" | "processing"
  createdAt: string
}

const mockCreatorReels: CreatorReel[] = [
  {
    id: "1",
    title: "React Hooks Explained",
    views: 12500,
    likes: 845,
    completions: 3200,
    status: "published",
    createdAt: "2025-11-15",
  },
  {
    id: "2",
    title: "CSS Grid Mastery",
    views: 8932,
    likes: 512,
    completions: 2100,
    status: "published",
    createdAt: "2025-11-10",
  },
]

export default function CreatorPage() {
  const [reels, setReels] = useState<CreatorReel[]>(mockCreatorReels)
  const totalViews = reels.reduce((sum, r) => sum + r.views, 0)
  const totalLikes = reels.reduce((sum, r) => sum + r.likes, 0)
  const totalCompletions = reels.reduce((sum, r) => sum + r.completions, 0)

  const handleUpload = async (formData: FormData) => {
    console.log("[v0] Upload form submitted")
    // API call would go here
    alert("Reel uploaded successfully!")
  }

  return (
    <SignedIn>
      <div className="min-h-screen bg-background">
        <Navbar />
        {/* Header */}
        <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-primary">LearnBite Creator</div>
              <Button variant="outline">Account Settings</Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold">{totalViews.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-secondary" />
                  <span className="text-2xl font-bold">{totalLikes.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Completions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-2xl font-bold">{totalCompletions.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Published Reels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold">{reels.filter((r) => r.status === "published").length}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="upload" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="upload">Upload Reel</TabsTrigger>
              <TabsTrigger value="reels">My Reels</TabsTrigger>
            </TabsList>

            <TabsContent value="upload">
              <div className="max-w-3xl">
                <UploadForm onSubmit={handleUpload} />
              </div>
            </TabsContent>

            <TabsContent value="reels">
              <div className="space-y-4">
                {reels.map((reel) => (
                  <Card key={reel.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle>{reel.title}</CardTitle>
                          <CardDescription>{reel.createdAt}</CardDescription>
                        </div>
                        <div className="text-sm font-medium px-3 py-1 rounded-full bg-green-100 text-green-800">
                          {reel.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Views</p>
                          <p className="text-xl font-semibold">{reel.views.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Likes</p>
                          <p className="text-xl font-semibold">{reel.likes.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Completions</p>
                          <p className="text-xl font-semibold">{reel.completions.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </SignedIn>
  )
}
