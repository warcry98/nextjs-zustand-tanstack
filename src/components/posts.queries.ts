import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPosts, removeSelectedPosts, removeAllPosts, IPostItem } from "./posts.api";

export function usePosts() {
  const { data, isLoading, error, refetch } = useQuery<IPostItem[]>({
    queryKey: ['posts'],
    queryFn: getPosts,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
  return { posts: data ?? [], isLoading, error, refetch }
}

export const useRemoveSelectedPosts = (onSuccess?:Function) => {
  const queryClient = useQueryClient()
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (ids: number[]) => removeSelectedPosts(ids),
    onSuccess: async (ids: number[]) => {
      await queryClient.setQueryData(["posts"],(prev: IPostItem[]) => {
        return prev.filter(x => !ids.includes(x.id))
      })
      onSuccess?.()
    }
  })
  return { remove: mutateAsync, isPending }
}

export const useRemoveAllPosts = (onSuccess?:Function) => {
  const queryClient = useQueryClient()
  const { mutateAsync, isPending } = useMutation({
    mutationFn: removeAllPosts,
    onSuccess: async () => {
      await queryClient.setQueryData(["posts"],() => {
        return []
      })
      onSuccess?.()
    }
  })
  return { removeAll: mutateAsync, isPending }
}