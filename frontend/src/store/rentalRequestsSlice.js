// rentalRequestsSlice: requests I sent, and requests other people sent for my items.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../api/client.js';

const tokenOf = (getState) => getState().auth.token;

// Note: we only send the item and dates. The server calculates the price itself.
export const createRentalRequest = createAsyncThunk(
  'rentals/create',
  ({ itemId, startDate, endDate }, { getState }) =>
    apiRequest('/rentals', {
      method: 'POST',
      body: { itemId, startDate, endDate },
      token: tokenOf(getState),
    })
);

export const fetchMyRequests = createAsyncThunk('rentals/fetchMine', (_, { getState }) =>
  apiRequest('/rentals/mine', { token: tokenOf(getState) })
);

export const fetchIncomingRequests = createAsyncThunk('rentals/fetchIncoming', (_, { getState }) =>
  apiRequest('/rentals/incoming', { token: tokenOf(getState) })
);

export const updateRequestStatus = createAsyncThunk(
  'rentals/updateStatus',
  ({ id, status }, { getState }) =>
    apiRequest(`/rentals/${id}/status`, { method: 'PATCH', body: { status }, token: tokenOf(getState) })
);

export const cancelRequest = createAsyncThunk('rentals/cancel', async (id, { getState }) => {
  await apiRequest(`/rentals/${id}`, { method: 'DELETE', token: tokenOf(getState) });
  return id;
});

const rentalRequestsSlice = createSlice({
  name: 'rentalRequests',
  initialState: {
    myRequests: [],
    incomingRequests: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyRequests.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchMyRequests.fulfilled, (state, action) => {
        state.status = 'idle';
        state.myRequests = action.payload;
      })
      .addCase(fetchMyRequests.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchIncomingRequests.fulfilled, (state, action) => {
        state.incomingRequests = action.payload;
      })
      .addCase(fetchIncomingRequests.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        // Only the status changed, so keep the populated item/renter data we already have.
        const request = state.incomingRequests.find((r) => r._id === action.payload._id);
        if (request) request.status = action.payload.status;
      })
      .addCase(updateRequestStatus.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(cancelRequest.fulfilled, (state, action) => {
        state.myRequests = state.myRequests.filter((r) => r._id !== action.payload);
      })
      .addCase(cancelRequest.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export default rentalRequestsSlice.reducer;
