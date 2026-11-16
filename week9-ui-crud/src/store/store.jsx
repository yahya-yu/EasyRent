
import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "../slice/itemSlice";

const myStore = configureStore({
    reducer: {
        myitem: itemReducer,
    },
});

export default myStore;
