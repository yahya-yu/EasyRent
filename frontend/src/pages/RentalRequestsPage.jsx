// Rental Requests page:
//  1. Requests I sent (I can cancel pending ones).
//  2. Requests for my items (I can accept or reject them).
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  cancelRequest,
  fetchIncomingRequests,
  fetchMyRequests,
  updateRequestStatus,
} from '../store/rentalRequestsSlice.js';
import { formatDate, formatPrice } from '../utils/rentalPrice.js';

function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}

export default function RentalRequestsPage() {
  const dispatch = useDispatch();
  const { myRequests, incomingRequests, status, error } = useSelector((state) => state.rentalRequests);

  useEffect(() => {
    dispatch(fetchMyRequests());
    dispatch(fetchIncomingRequests());
  }, [dispatch]);

  return (
    <div>
      <h1>Rental requests</h1>
      {status === 'loading' && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <h2>Requests for my items</h2>
      {incomingRequests.length === 0 ? (
        <p className="muted">Nobody has requested your items yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Item</th><th>Renter</th><th>Dates</th><th>Total</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {incomingRequests.map((request) => (
              <tr key={request._id}>
                <td><Link to={`/items/${request.itemId?._id}`}>{request.itemId?.name}</Link></td>
                <td data-label="Renter">{request.renterId?.name}</td>
                <td data-label="Dates">{formatDate(request.startDate)} → {formatDate(request.endDate)}</td>
                <td data-label="Total">{formatPrice(request.totalPrice)}</td>
                <td data-label="Status"><StatusBadge status={request.status} /></td>
                <td className="actions">
                  {request.status === 'pending' && (
                    <>
                      <button onClick={() => dispatch(updateRequestStatus({ id: request._id, status: 'accepted' }))}>
                        Accept
                      </button>
                      <button className="button-danger"
                        onClick={() => dispatch(updateRequestStatus({ id: request._id, status: 'rejected' }))}>
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Requests I sent</h2>
      {myRequests.length === 0 ? (
        <p className="muted">You have not requested any items yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Item</th><th>Owner</th><th>Dates</th><th>Total</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {myRequests.map((request) => (
              <tr key={request._id}>
                <td><Link to={`/items/${request.itemId?._id}`}>{request.itemId?.name}</Link></td>
                <td data-label="Owner">{request.ownerId?.name}</td>
                <td data-label="Dates">{formatDate(request.startDate)} → {formatDate(request.endDate)}</td>
                <td data-label="Total">{formatPrice(request.totalPrice)}</td>
                <td data-label="Status"><StatusBadge status={request.status} /></td>
                <td className="actions">
                  {request.status === 'pending' && (
                    <button className="button-light" onClick={() => dispatch(cancelRequest(request._id))}>
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
