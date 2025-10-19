"use client"

import { usePosts } from "../posts.queries"
import { usePostsStoreActions } from "../posts.store"
import { usePostsActionController } from "../posts.controller"

const Posts = () => {
    const { posts, isLoading, error } = usePosts()
    const { togglePostSelect, cleanSelectedPosts } = usePostsStoreActions()
    const { selectedPostsCount, removeSelectedPosts, reFetchPosts, removeAll, selectedPostsIds } = usePostsActionController()

    if (isLoading) return <p>Loading</p>
    if (error) return <p>Failed to load</p>

    return (
        <section className="space-y-4">
            <div className="flex items-center gap-3 sticky top-0">
                <button type="button" className="px-3 py-1 rounded hover:bg-gray-600 bg-gray-300" onClick={() => reFetchPosts()}>Refresh</button>
                <button type="button" className="px-3 py-1 rounded hover:bg-yellow-600 bg-yellow-300" onClick={() => removeSelectedPosts()}>Remove Selected ({selectedPostsCount})</button>
                <button type="button" className="px-3 py-1 rounded hover:bg-red-600 bg-red-300" onClick={() => removeAll()}>Remove</button>
                <button type="button" className="ml-auto px-3 py-1 rounded hover:bg-blue-600 bg-blue-300" onClick={() => cleanSelectedPosts()}>Clear Selection</button>
            </div>
            
            <ul className="divide-y divide-gray-200 rounded border">
                {posts.map(p => {
                    const isSelected = selectedPostsIds.has(p.id)
                    return (
                    <li 
                        key={p.id}
                        className="p-3 hover:bg-gray-50 flex item-start gap-3"
                        onClick={() => togglePostSelect(p.id)}
                    >
                        <input 
                            type="checkbox" 
                            aria-label={`Select post id ${p.id}`}
                            checked={isSelected}
                            onChange={() => togglePostSelect(p.id)} 
                            onClick={(e) => e.stopPropagation()}
                            className="mt-1"/>
                        <div>
                            <h3 className="font-medium">{p.title}</h3>
                            <p className="text-sm text-gray-600">{p.body}</p>
                        </div>
                    </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default Posts