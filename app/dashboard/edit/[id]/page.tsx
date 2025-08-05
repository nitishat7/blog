'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/auth-store'
import { usePostsStore } from '@/lib/posts-store'
import { ProtectedRoute } from '@/components/protected-route'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'

interface EditPostPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const resolvedParams = await params
  const postId = parseInt(resolvedParams.id)

  return (
    <EditPostContent postId={postId} />
  )
}

function EditPostContent({ postId }: { postId: number }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const { user } = useAuthStore()
  const { currentPost, getPost, updatePost, isLoading, error, clearError } = usePostsStore()
  const router = useRouter()

  useEffect(() => {
    if (postId) {
      getPost(postId)
    }
  }, [postId, getPost])

  useEffect(() => {
    if (currentPost) {
      setTitle(currentPost.title)
      setBody(currentPost.body)
    }
  }, [currentPost])

  useEffect(() => {
    if (error) {
      toast.error(error)
      clearError()
    }
  }, [error, clearError])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !body.trim()) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      await updatePost(postId, {
        title: title.trim(),
        body: body.trim(),
        userId: user?.id || 1
      })
      
      toast.success('Post updated successfully!')
      router.push('/dashboard')
    } catch (error) {
      toast.error('Failed to update post. Please try again.')
    }
  }

  const handleCancel = () => {
    router.push('/dashboard')
  }

  if (isLoading && !currentPost) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <Button 
                variant="ghost" 
                onClick={handleCancel}
                className="mr-4"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">Edit Post</h1>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardHeader>
              <CardTitle>Edit Blog Post</CardTitle>
              <CardDescription>
                Update your post content and title
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter your post title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="body">Content</Label>
                  <Textarea
                    id="body"
                    placeholder="Write your post content here..."
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="min-h-[300px]"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>{isLoading ? 'Updating...' : 'Update Post'}</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
} 