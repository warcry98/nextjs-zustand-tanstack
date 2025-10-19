import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { getPosts } from '@/components/posts.api';
import Posts from '@/components/views/Posts'

export default async function Home() {
  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  })

  const state = dehydrate(queryClient)

  return (
    <main className='mx-auto max-w-3xl p-6 space-y-6'>
      <h1 className='text-2xl font-semibold'>Posts</h1>
      <HydrationBoundary state={state}>
        <Posts />
      </HydrationBoundary>
    </main>
  );
}
