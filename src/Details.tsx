import { useEffect, useState } from "react"
import { PostCallback } from "./App"
import Post from "./Post"

type Comment = {
    id: number,
    body: string,
}

type DetailProps = {
    post: Post,
    onClose: () => void
}

function Details({ post, onClose }: DetailProps) {
    const [ comments, setComments ] = useState([] as Comment[])

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`).then(r => {
            r.json().then(json => setComments(json))
        })
    }, [])

    return <>
        <button onClick={onClose}>Close</button>

        <h1>{post.title}</h1>
        <p>{post.body}</p>

        {comments.length > 0 && <>
            <h2>Comments</h2>
            <ul>
                {comments.map(c => <li key={c.id}>{c.body}</li>)}
            </ul>
        </>}
    </>
}

export default Details
