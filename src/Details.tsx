import { useEffect, useState } from "react"
import { resetPost } from "./redux/postSlice"
import Post from "./Post"
import { useDispatch } from "react-redux"

type Comment = {
    id: number,
    body: string,
}

type DetailProps = {
    post: Post
}

function Details({ post }: DetailProps) {
    const [ comments, setComments ] = useState([] as Comment[])
    const dispatch = useDispatch()

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`).then(r => {
            r.json().then(json => setComments(json))
        })
    }, [])

    return <>
        <button onClick={() => dispatch(resetPost())}>Close</button>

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
