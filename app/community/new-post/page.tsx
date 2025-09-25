"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useCommunity, Discussion } from "@/contexts/CommunityContext"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  ImagePlus,
  Send,
  User,
  Tag,
  ListOrdered,
  Smile,
  X,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function NewPostPage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const { addDiscussion } = useCommunity()
  const router = useRouter()
  const { toast } = useToast()

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      toast({
        title: "Error",
        description: "Please fill in both the title and content.",
        variant: "destructive",
        duration: 3000,
      })
      return
    }

    const newDiscussion: Discussion = {
      id: Date.now(),
      author: {
        name: "Anonymous Farmer",
        avatar: "https://imgs.search.brave.com/busrkZTfRJQ7vWXP74nfCS-PFk-0s8mDfDUfTC-P908/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2MzL2U4/L2NmL2MzZThjZmEy/MWM0YTBlNjhhODgy/MGUyMzUxZjMzMGQz/LmpwZw",
        location: "India",
        isVerified: false,
      },
      title,
      content,
      tags: ["New Post"],
      likes: 0,
      comments: 0,
      timeAgo: "Just now",
      images: imagePreview ? [imagePreview] : ["https://imgs.search.brave.com/SGgndg9-T6ArIjVmECNLF5Pej_A8wWQScaMJPcKrWDo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YWdyaXZpLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMS8w/NS9Dcm9wLURpc2Vh/c2VzLVRoZS1OaWdo/dG1hcmUtb2YtRXZl/cnktRmFybWVyLTEy/MDB4NTY1LmpwZWc"],
    }

    addDiscussion(newDiscussion)
    toast({
      title: "Success!",
      description: "Your discussion has been posted.",
      duration: 3000,
    })
    router.push("/community")
  }

  // A simple flag to check if the post button should be enabled
  const isPostDisabled = !title.trim() || !content.trim();

  return (
    <main className="min-h-screen bg-slate-50">
      {/* --- Modern Header --- */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center gap-3 border-b">
        <Link href="/community">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5 text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Create a New Post</h1>
      </header>

      <div className="p-4 md:p-6">
        {/* --- Minimalist Post Card --- */}
        <Card className="p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
              <User className="h-6 w-6 text-slate-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Anonymous Farmer</p>
              <p className="text-xs text-slate-500">Posting publicly</p>
            </div>
          </div>

          <div className="space-y-2">
            <Input
              placeholder="Add a title for your problem..."
              className="text-2xl font-bold border-0 px-1 h-auto focus-visible:ring-0"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
              placeholder="What are you facing? Describe your issue in detail here..."
              className="text-base min-h-48 border-0 px-1 focus-visible:ring-0 resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          {/* --- Image Preview --- */}
          {imagePreview && (
            <div className="mt-4 relative w-fit">
              <Image
                src={imagePreview}
                alt="Preview"
                width={150}
                height={150}
                className="rounded-lg object-cover"
              />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* --- Realistic Action Toolbar --- */}
          <div className="flex justify-between items-center pt-4 mt-4 border-t">
            <div className="flex items-center gap-2">
              <label
                htmlFor="image-upload"
                className="cursor-pointer text-green-600 hover:bg-green-50 p-2 rounded-full"
                title="Add Image"
              >
                <ImagePlus className="h-5 w-5" />
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              {/* These icons are for visual purposes to make it look realistic */}
              <div className="text-slate-400 p-2 rounded-full cursor-not-allowed" title="Add Tags (coming soon)">
                <Tag className="h-5 w-5" />
              </div>
              <div className="text-slate-400 p-2 rounded-full cursor-not-allowed" title="Create Poll (coming soon)">
                <ListOrdered className="h-5 w-5" />
              </div>
              <div className="text-slate-400 p-2 rounded-full cursor-not-allowed" title="Add Emoji (coming soon)">
                <Smile className="h-5 w-5" />
              </div>
            </div>

            <Button
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed"
              onClick={handleSubmit}
              disabled={isPostDisabled}
            >
              <Send className="h-4 w-4 mr-2" />
              Post
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}