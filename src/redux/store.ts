import { configureStore } from "@reduxjs/toolkit"
import { postReducer } from "./postSlice"
import Post from "../Post"

export type ReduxState = {
    post: { value: Post }
}

const postStore = configureStore({
    reducer: {
        post: postReducer
    }
})

export default postStore
