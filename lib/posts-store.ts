import { create } from 'zustand'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

interface PostsState {
  posts: Post[]
  currentPost: Post | null
  isLoading: boolean
  error: string | null
  fetchPosts: () => Promise<void>
  createPost: (post: Omit<Post, 'id'>) => Promise<void>
  updatePost: (id: number, post: Partial<Post>) => Promise<void>
  deletePost: (id: number) => Promise<void>
  getPost: (id: number) => Promise<void>
  clearError: () => void
}

// Helper functions for localStorage
const getStoredPosts = (): Post[] => {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem('blog-posts')
  return stored ? JSON.parse(stored) : []
}

const setStoredPosts = (posts: Post[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem('blog-posts', JSON.stringify(posts))
}

export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true, error: null })
    
    try {
      // Use localStorage instead of API
      const posts = getStoredPosts()
      set({ posts, isLoading: false })
    } catch (error) {
      set({ 
        isLoading: false, 
        error: 'Failed to fetch posts. Please try again.' 
      })
    }
  },

  createPost: async (post) => {
    set({ isLoading: true, error: null })
    
    try {
      const newPost = {
        ...post,
        id: Date.now() // Generate unique ID
      }
      
      const currentPosts = getStoredPosts()
      const updatedPosts = [newPost, ...currentPosts]
      setStoredPosts(updatedPosts)
      
      set(state => ({
        posts: updatedPosts,
        isLoading: false
      }))
    } catch (error) {
      set({ 
        isLoading: false, 
        error: 'Failed to create post. Please try again.' 
      })
    }
  },

  updatePost: async (id, post) => {
    set({ isLoading: true, error: null })
    
    try {
      const currentPosts = getStoredPosts()
      const updatedPosts = currentPosts.map(p => 
        p.id === id ? { ...p, ...post } : p
      )
      setStoredPosts(updatedPosts)
      
      const updatedPost = updatedPosts.find(p => p.id === id)
      
      set(state => ({
        posts: updatedPosts,
        currentPost: state.currentPost?.id === id ? updatedPost || state.currentPost : state.currentPost,
        isLoading: false
      }))
    } catch (error) {
      set({ 
        isLoading: false, 
        error: 'Failed to update post. Please try again.' 
      })
    }
  },

  deletePost: async (id) => {
    set({ isLoading: true, error: null })
    
    try {
      const currentPosts = getStoredPosts()
      const updatedPosts = currentPosts.filter(p => p.id !== id)
      setStoredPosts(updatedPosts)
      
      set(state => ({
        posts: updatedPosts,
        currentPost: state.currentPost?.id === id ? null : state.currentPost,
        isLoading: false
      }))
    } catch (error) {
      set({ 
        isLoading: false, 
        error: 'Failed to delete post. Please try again.' 
      })
    }
  },

  getPost: async (id) => {
    set({ isLoading: true, error: null })
    
    try {
      const posts = getStoredPosts()
      const post = posts.find(p => p.id === id)
      
      if (post) {
        set({ currentPost: post, isLoading: false })
      } else {
        set({ 
          isLoading: false, 
          error: 'Post not found. Please try again.' 
        })
      }
    } catch (error) {
      set({ 
        isLoading: false, 
        error: 'Failed to fetch post. Please try again.' 
      })
    }
  },

  clearError: () => {
    set({ error: null })
  }
})) 