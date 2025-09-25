"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCommunity } from "@/contexts/CommunityContext" // <-- IMPORT CONTEXT
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MessageCircle, ThumbsUp, MessageSquare, BookOpen, Award, Plus, Filter, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"

// Mock Data from your code (can be removed if not used)
const mockKnowledgeArticles = [ { id: 1, title: "Advanced Wheat Farming Techniques", description: "Information on modern techniques and seeds for wheat crops.", category: "Crop Technology", readTime: "5 min", views: 1250, image: "/placeholder.svg?height=150&width=250", isSaved: true } ]
const mockSuccessStories = [ { id: 1, farmer: { name: "Mahesh Patel", avatar: "/placeholder.svg?height=60&width=60", location: "Gujarat" }, title: "Drip Irrigation Changed My Fortune", summary: "A farmer struggling with water scarcity doubled his income by adopting drip irrigation.", impact: "120% increase in income, 60% water savings", image: "/placeholder.svg?height=200&width=350", likes: 128 } ]

export default function CommunityPage() {
  const { discussions } = useCommunity() // <-- GET DISCUSSIONS FROM CONTEXT
  const [searchQuery, setSearchQuery] = useState("")
  const { toast } = useToast()

  const filteredDiscussions = discussions.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.content.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => b.id - a.id); // Sort to show newest posts first

  const handleLike = (id: number) => toast({ title: `Liked post ${id}`, duration: 2000 })

  return (
    <main className="min-h-screen bg-slate-50">
      {/* --- Redesigned Header --- */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-20 p-4 flex items-center gap-3 border-b">
        {/* The back button functionality is preserved but not shown as it's in a layout file */}
        <h1 className="text-lg font-semibold text-slate-800">Community Hub</h1>
      </header>
      
      <div className="p-4 space-y-4">
        {/* --- Redesigned Controls --- */}
        <div className="flex gap-2 sticky top-[73px] z-10 bg-slate-50 py-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input type="text" placeholder="Search discussions..." className="pl-9" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          <Link href="/community/new-post">
            <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New Post</span>
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="discussions" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="discussions"><MessageCircle className="h-4 w-4 mr-2" />Discussions</TabsTrigger>
            <TabsTrigger value="knowledge"><BookOpen className="h-4 w-4 mr-2" />Knowledge</TabsTrigger>
            <TabsTrigger value="success"><Award className="h-4 w-4 mr-2" />Success</TabsTrigger>
          </TabsList>
          
          <TabsContent value="discussions" className="space-y-4 pt-4">
            {filteredDiscussions.length > 0 ? filteredDiscussions.map((discussion) => (
              // --- Redesigned Post Card ---
              <Card key={discussion.id} className="p-0 overflow-hidden shadow-sm">
                {/* Card Header */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border"><AvatarImage src={discussion.author.avatar} /><AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback></Avatar>
                    <div>
                      <span className="font-semibold text-sm text-slate-800">{discussion.author.name}</span>
                      <p className="text-xs text-slate-500">{discussion.author.location} • {discussion.timeAgo}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500"><MoreHorizontal className="h-4 w-4" /></Button>
                </div>
                
                {/* Card Content */}
                <div className="px-4 pb-4 space-y-3">
                  <Link href={`/community/discussions/${discussion.id}`} className="block">
                    <h3 className="font-bold text-lg text-slate-900 hover:text-green-700 transition-colors">{discussion.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-3">
                      {discussion.content}
                    </p>
                  </Link>
                  {discussion.images[0] && (
                    <div className="mt-3 rounded-lg border overflow-hidden max-h-96">
                      <Image src={discussion.images[0]} alt={discussion.title} width={800} height={600} className="w-full h-auto object-cover" />
                    </div>
                  )}
                </div>
                
                {/* Card Footer Actions */}
                <div className="flex justify-between items-center text-slate-600 border-t bg-slate-50 px-4 py-2">
                  <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={() => handleLike(discussion.id)}>
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm font-medium">{discussion.likes}</span>
                  </Button>
                  <Link href={`/community/discussions/${discussion.id}`}>
                    <Button variant="ghost" size="sm" className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span className="text-sm font-medium">{discussion.comments} Comments</span>
                    </Button>
                  </Link>
                </div>
              </Card>
            )) : (
              <div className="text-center py-16">
                <p className="text-slate-500">No discussions found. Be the first to post!</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="knowledge">
             <p className="text-center py-16 text-slate-500">Knowledge Base coming soon.</p>
          </TabsContent>
          <TabsContent value="success">
             <p className="text-center py-16 text-slate-500">Success Stories coming soon.</p>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}