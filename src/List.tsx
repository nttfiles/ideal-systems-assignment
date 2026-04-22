import { useEffect, useMemo, useState } from "react"
import { setPost } from "./redux/postSlice"
import Post from "./Post"
import { useDispatch } from "react-redux"

function List() {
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
            {filtered.map(p => <ListItem post={p} key={p.id}/>)}
        </ul>
    </>
}

type ListItemProps = {
    post: Post
}

function ListItem({ post }: ListItemProps) {
    const dispatch = useDispatch()

    return <li>
        <span>{post.title} </span>
        <button onClick={() => { dispatch(setPost(post)) }}>View</button>
    </li>
}

export default List
