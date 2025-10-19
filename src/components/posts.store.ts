import { create } from "zustand";

interface PostsStore {
  selectedPostIds: Set<number>
  actions: PostsStoreActions
}

interface PostsStoreActions {
  togglePostSelect: (id: number) => void
  cleanSelectedPosts: () => void
}

// Creating Zustand store
const usePostsStore = create<PostsStore>((set, get) => ({
  selectedPostIds: new Set<number>(),
  actions: {
    togglePostSelect: (id: number) => {
      // Get the current selected posts
      const { selectedPostIds } = get()
      // If the post is already selected, remove it
      if (selectedPostIds.has(id)) {
        selectedPostIds.delete(id)
        // If not selected, add it
      } else {
        selectedPostIds.add(id)
      }
      // Update the state with the new set of selected post IDs
      set({selectedPostIds: new Set(Array.from(selectedPostIds))})
    },
    cleanSelectedPosts: () => set({selectedPostIds: new Set()})
  }
}))

// Custom hooks
// Hook to get the set of selected posts
export const useSelectedPostsIds = () => usePostsStore((state) => state.selectedPostIds)
// Hook to get actions to work with state
export const usePostsStoreActions = () => usePostsStore((state) => state.actions)
// Hook o check if a post with the provided ID is already selected
export const usePostsIsSelected = (id: number): boolean => usePostsStore((state) => state.selectedPostIds.has(id))
// Get the amount of selected posts
export const useSelectedPostsCount = (): number => usePostsStore((state) => state.selectedPostIds.size)