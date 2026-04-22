import { createSlice } from "@reduxjs/toolkit"
import Post from "../Post"

const postSlice = createSlice({
    name: "post",
    initialState: {
        value: null as Post | null
    },
    reducers: {
        setPost: (state, { payload }) => {
            state.value = payload
        },
        resetPost: state => {
            state.value = null
        },
    }
})

export const postReducer = postSlice.reducer
export const { setPost, resetPost } = postSlice.actions
