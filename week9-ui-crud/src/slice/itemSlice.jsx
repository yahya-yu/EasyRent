
import { createSlice } from "@reduxjs/toolkit";
import { sampleItems } from "../data/sampleData.jsx";

const initialState = {
    items: sampleItems,
};

const itemSlice = createSlice({
    name: "item",
    initialState,
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload);
        },

        updateItem: (state, action) => {
            state.items = state.items.map((item) =>
                item.id === action.payload.id ? action.payload : item
            );
        },

        deleteItem: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },
    },
});

export const { addItem, updateItem, deleteItem } = itemSlice.actions;

export default itemSlice.reducer;
