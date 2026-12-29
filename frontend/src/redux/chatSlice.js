import { createSlice } from "@reduxjs/toolkit";
const chatSlice = createSlice({
    name:"chat",
    initialState:{
        onlineUsers:[],
        messages:[]

    },
    reducers:{
        setOnlineUsers:(state,action)=>{
            state.onlineUsers = action.payload
        },
        setMessages:(state,action)=>{
            state.messages = Array.isArray(action.payload) ? action.payload : []
        },
        addMessage:(state,action)=>{
            const incoming = action.payload;
            if (!incoming?._id) return;
            const alreadyExists = state.messages.some((msg) => msg._id === incoming._id);
            if (!alreadyExists) {
                state.messages.push(incoming);
            }
        },
        removeMessage:(state,action)=>{
            state.messages = state.messages.filter((msg) => msg._id !== action.payload);
        }
    }
})
export const {setOnlineUsers,setMessages,addMessage,removeMessage} = chatSlice.actions;
export default chatSlice.reducer