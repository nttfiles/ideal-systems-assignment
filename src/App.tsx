import React, { useState } from "react"
import List from "./List"
import Post from "./Post"
import Details from "./Details"

export type PostCallback = (post: Post | null) => void

function App() {
    const [ selected, setSelected ] = useState(null as Post | null)

    if (selected !== null) {
        return <Details post={selected} onClose={() => setSelected(null)}/>
    } else {
        return <List onSelect={setSelected}/>
    }
}

export default App
