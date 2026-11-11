import { createSlice } from "@reduxjs/toolkit";

const changePassword = createSlice({
    name: 'passwordState',
    initialState: false,
    reducers: {
        setModal: (_, actions) => {
            return actions.payload
        }
    }
})

export default changePassword.reducer

export const { setModal } = changePassword.actions