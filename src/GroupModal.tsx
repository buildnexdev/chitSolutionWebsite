import { Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchPublicGroup, type PublicChitGroup, type PublicChitGroupDetail } from './publicApi';

const inr = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

type GroupModalProps = {
  group: PublicChitGroup;
  onClose: () => void;
  onJoin: (group: PublicChitGroup) => void;
};

export default function GroupModal({ group, onClose, onJoin }: GroupModalProps) {
  const [detail, setDetail] = useState<PublicChitGroupDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    setDetail(null);
    void fetchPublicGroup(group.groupId)
      .then((row) => {
        if (active) setDetail(row);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load members.');
      });
    return () => {
      active = false;
    };
  }, [group.groupId]);

  const members = detail?.members ?? [];

  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="group-modal-title">
      <div className="modal-card">
        <header className="modal-head">
          <div>
            <p className="scheme-term">{group.chitType || 'Group'}</p>
            <h3 id="group-modal-title">{group.groupName}</h3>
            <p className="code">{group.groupCode}</p>
          </div>
          <button type="button" className="modal-x" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <ul className="modal-facts">
          <li>
            Branch <b>{group.branchName || '—'}</b>
          </li>
          <li>
            Chit amount <b>{inr(group.totalChitValue)}</b>
          </li>
          <li>
            Monthly <b>{inr(group.monthlySubscriptionAmount)}</b>
          </li>
          <li>
            Duration <b>{group.chitDurationMonths ? `${group.chitDurationMonths} months` : '—'}</b>
          </li>
          <li>
            Members{' '}
            <b>
              {group.enrolledMembers} / {group.numberOfMembers}
            </b>
          </li>
        </ul>
        <h4>
          <Users size={16} /> Member details
        </h4>
        {error ? <p className="join-error">{error}</p> : null}
        {!error && !detail ? <p className="muted-line">Loading members…</p> : null}
        {detail && members.length === 0 ? (
          <p className="muted-line">No members enrolled in this group yet.</p>
        ) : null}
        {members.length > 0 ? (
          <div className="member-table-wrap">
            <table className="member-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Member</th>
                  <th>Status</th>
                  <th>Enrolled</th>
                </tr>
              </thead>
              <tbody>
                {members.map((row, index) => (
                  <tr key={`${row.ticketNumber}-${index}`}>
                    <td>{row.ticketNumber}</td>
                    <td>{row.memberName}</td>
                    <td>{row.status}</td>
                    <td>{row.enrollmentDate || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <div className="modal-actions">
          <button type="button" className="btn light" onClick={onClose}>
            Close
          </button>
          <button type="button" className="btn gold" onClick={() => onJoin(group)}>
            Join now
          </button>
        </div>
      </div>
    </div>
  );
}
