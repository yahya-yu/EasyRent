// Rental Requests: the screen only (design). The buttons will work in Week 11.
import { sampleRequests } from '../data/sampleData.js';

export default function RentalRequestsPage() {
  return (
    <div>
      <h1>Rental requests</h1>

      <table className="card table">
        <thead>
          <tr><th>Item</th><th>From</th><th>Dates</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {sampleRequests.map((r) => (
            <tr key={r.id}>
              <td data-label="Item">{r.itemName}</td>
              <td data-label="From">{r.renter}</td>
              <td data-label="Dates">{r.startDate} → {r.endDate}</td>
              <td data-label="Status"><span className={'tag tag-' + r.status}>{r.status}</span></td>
              <td className="actions">
                <button className="btn btn-small">Accept</button>
                <button className="btn btn-small btn-danger">Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
