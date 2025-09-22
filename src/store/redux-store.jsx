import { configureStore } from '@reduxjs/toolkit';
import homeReducer from './reducers/homeReducer'
const store = configureStore({
    reducer: {
        homeReducerService: homeReducer,
    },
});

export default store;