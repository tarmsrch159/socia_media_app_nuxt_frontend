export const useMockData = () => {
    const currentUser = {
        id: 'u1',
        name: 'Alex Rivera',
        handle: '@arivera',
        avatar: 'https://i.pravatar.cc/150?u=arivera',
    }

    const posts = ref([
        {
            id: 'p1',
            user: {
                name: 'Sarah Chen',
                handle: '@schen_design',
                avatar: 'https://i.pravatar.cc/150?u=schen',
                time: '2h ago'
            },
            content: 'Just finished the new design system for our upcoming project. Minimalism represents the ultimate sophistication. 🎨✨ #design #minimalism',
            image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2067&auto=format&fit=crop',
            likes: 124,
            comments: 18,
            isLiked: false,
            commentsList: [
                { id: 'c1', user: 'Mike Ross', text: 'Love the color palette!', time: '1h' },
                { id: 'c2', user: 'Jessica P.', text: 'Clean and elegant.', time: '45m' }
            ]
        },
        {
            id: 'p2',
            user: {
                name: 'David Kim',
                handle: '@dkim_dev',
                avatar: 'https://i.pravatar.cc/150?u=dkim',
                time: '4h ago'
            },
            content: 'Working on some Vue 3 + Nuxt features today. The developer experience is just unmatched. 🚀',
            likes: 89,
            comments: 5,
            isLiked: true,
            commentsList: [
                 { id: 'c3', user: 'Alex Rivera', text: 'Nuxt is a game changer!', time: '3h' }
            ]
        },
        {
            id: 'p3',
            user: {
                name: 'Elena Rodriguez',
                handle: '@elena_photo',
                avatar: 'https://i.pravatar.cc/150?u=elena',
                time: '6h ago'
            },
            content: 'Sunset vibes from my weekend trip. Nature is the best artist. 🌅',
            image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop',
            likes: 452,
            comments: 42,
            isLiked: false,
            commentsList: []
        }
    ])

    const toggleLike = (postId: string) => {
        const post = posts.value.find(p => p.id === postId)
        if (post) {
            post.isLiked = !post.isLiked
            post.likes += post.isLiked ? 1 : -1
        }
    }

    const addComment = (postId: string, text: string) => {
        const post = posts.value.find(p => p.id === postId)
        if (post && text.trim()) {
            post.commentsList.push({
                id: `new-${Date.now()}`,
                user: currentUser.name,
                text: text,
                time: 'Just now'
            })
            post.comments++
        }
    }

    return {
        currentUser,
        posts,
        toggleLike,
        addComment
    }
}
