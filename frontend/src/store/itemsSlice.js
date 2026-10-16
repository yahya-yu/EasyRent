// itemsSlice: all listings, my listings, the item being viewed, categories,
// and the search/filter values used on the Browse page.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../api/client.js';

// getState() lets a thunk read the login token from authSlice.
const tokenOf = (getState) => getState().auth.token;

export const fetchItems = createAsyncThunk('items/fetchAll', () => apiRequest('/items'));

export const fetchCategories = createAsyncThunk('items/fetchCategories', () =>
  apiRequest('/categories')
);

export const fetchItemById = createAsyncThunk('items/fetchOne', (id) => apiRequest(`/items/${id}`));

export const fetchMyItems = createAsyncThunk('items/fetchMine', (_, { getState }) =>
  apiRequest('/items/mine', { token: tokenOf(getState) })
);

export const createItem = createAsyncThunk('items/create', (item, { getState }) =>
  apiRequest('/items', { method: 'POST', body: item, token: tokenOf(getState) })
);

export const updateItem = createAsyncThunk('items/update', ({ id, item }, { getState }) =>
  apiRequest(`/items/${id}`, { method: 'PUT', body: item, token: tokenOf(getState) })
);

export const deleteItem = createAsyncThunk('items/delete', async (id, { getState }) => {
  await apiRequest(`/items/${id}`, { method: 'DELETE', token: tokenOf(getState) });
  return id;
});

export const emptyFilters = {
  search: '',
  category: '',
  maxPrice: '',
  location: '',
  onlyAvailable: true,
};

const itemsSlice = createSlice({
  name: 'items',
  initialState: {
    list: [],
    myItems: [],
    selectedItem: null,
    categories: [],
    filters: emptyFilters,
    status: 'idle', // 'idle' | 'loading' | 'failed'
    error: null,
  },
  reducers: {
    // Example: dispatch(setFilters({ category: 'Tools' }))
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = emptyFilters;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.status = 'idle';
        state.list = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchItemById.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.selectedItem = null;
      })
      .addCase(fetchItemById.fulfilled, (state, action) => {
        state.status = 'idle';
        state.selectedItem = action.payload;
      })
      .addCase(fetchItemById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchMyItems.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchMyItems.fulfilled, (state, action) => {
        state.status = 'idle';
        state.myItems = action.payload;
      })
      .addCase(fetchMyItems.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.myItems = state.myItems.filter((item) => item._id !== action.payload);
        state.list = state.list.filter((item) => item._id !== action.payload);
      });
  },
});

export const { setFilters, resetFilters } = itemsSlice.actions;
export default itemsSlice.reducer;
