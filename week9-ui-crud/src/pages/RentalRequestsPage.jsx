// Rental Requests: requests for my items (Accept / Reject) and requests I sent (Cancel).
import LoginNeeded from '../components/LoginNeeded.jsx';

function StatusTag({ status }) {
  return <span className={'tag tag-' + status}>{status}</span>;
}

export default function RentalRequestsPage({ requests, user, onChangeStatus, onCancel }) {
  if (!user) return <LoginNeeded />;

  const incoming = requests.filter((r) => r.owner === user);
  const sent = requests.filter((r) => r.renter === user);

  return (
    <div>
      <h1>Rental requests</h1>

      <h2>Requests for my items</h2>
      {incoming.length === 0 ? (
        <p className="card box">Nobody has asked for your items yet.</p>
      ) : (
        <table className="card table">
          <thead>
            <tr><th>Item</th><th>From</th><th>Dates</th><th>Total</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {incoming.map((r) => (
              <tr key={r.id}>
                <td data-label="Item">{r.itemName}</td>
                <td data-label="From">{r.renter}</td>
                <td data-label="Dates">{r.startDate} → {r.endDate}</td>
                <td data-label="Total" className="price">{r.totalPrice} OMR</td>
                <td data-label="Status"><StatusTag status={r.status} /></td>
                <td className="actions">
                  {r.status === 'pending' && (
                    <>
                      <button className="btn btn-small" onClick={() => onChangeStatus(r.id, 'accepted')}>Accept</button>
                      <button className="btn btn-small btn-danger" onClick={() => onChangeStatus(r.id, 'rejected')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Requests I sent</h2>
      {sent.length === 0 ? (
        <p className="card box">You have not sent any requests yet.</p>
      ) : (
        <table className="card table">
          <thead>
            <tr><th>Item</th><th>Owner</th><th>Dates</th><th>Total</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {sent.map((r) => (
              <tr key={r.id}>
                <td data-label="Item">{r.itemName}</td>
                <td data-label="Owner">{r.owner}</td>
                <td data-label="Dates">{r.startDate} → {r.endDate}</td>
                <td data-label="Total" className="price">{r.totalPrice} OMR</td>
                <td data-label="Status"><StatusTag status={r.status} /></td>
                <td className="actions">
                  {r.status === 'pending' && (
                    <button className="btn btn-small btn-light" onClick={() => onCancel(r.id)}>Cancel</button>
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
