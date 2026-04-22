import React from "react"
import List from "./List"
import Details from "./Details"
import { useSelector } from "react-redux"
import { ReduxState } from "./redux/store"

function App() {
    const selected = useSelector((state: ReduxState) => state.post.value)

    if (selected !== null) {
        return <Details post={selected}/>
    } else {
        return <List/>
    }
}

export default App
