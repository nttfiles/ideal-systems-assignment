import { useEffect, useMemo, useState } from "react"
import { PostCallback } from "./App"
import Post from "./Post"

type ListProps = {
    onSelect: PostCallback,
}

function List({ onSelect }: ListProps) {
    const [ posts, setPosts ] = useState([] as Post[])
    const [ filter, setFilter ] = useState("")
    const filtered = useMemo(
        () => posts.filter(p => p.title.includes(filter)),
        [ posts, filter ]
    )

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts").then(r => {
            r.json().then(json => setPosts(json))
        })
    }, [])

    return <>
        <input value={filter} onChange={event => setFilter(event.target.value)}/>
        <ul>
            {filtered.map(p => <ListItem post={p} onSelect={onSelect} key={p.id}/>)}
        </ul>
    </>
}

type ListItemProps = {
    post: Post,
    onSelect: PostCallback,
}

function ListItem({ post, onSelect }: ListItemProps) {
    return <li>
        <span>{post.title} </span>
        <button onClick={() => { onSelect(post) }}>View</button>
    </li>
}

export default List
