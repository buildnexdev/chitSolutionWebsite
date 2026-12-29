import { useEffect, useState, type FormEvent } from 'react';
import {
  submitWebsiteEnquiry,
  type PublicBranch,
  type PublicChitGroup,
} from './publicApi';

const inr = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

type JoinFormProps = {
  groups: PublicChitGroup[];
  branches: PublicBranch[];
  initialGroupId?: number | '';
  onDone?: () => void;
};

export default function JoinForm({ groups, branches, initialGroupId = '', onDone }: JoinFormProps) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [branchId, setBranchId] = useState<number | ''>('');
  const [groupId, setGroupId] = useState<number | ''>(initialGroupId);
  const [chitAmount, setChitAmount] = useState('');

  const selectedGroup = groups.find((item) => item.groupId === groupId) ?? null;
  const selectedBranch = branches.find((item) => item.branchId === branchId) ?? null;

  useEffect(() => {
    setGroupId(initialGroupId);
  }, [initialGroupId]);

  useEffect(() => {
    if (!selectedGroup) return;
    setChitAmount(selectedGroup.totalChitValue ? String(selectedGroup.totalChitValue) : '');
    if (selectedGroup.branchId && branches.some((item) => item.branchId === selectedGroup.branchId)) {
      setBranchId(selectedGroup.branchId);
    }
  }, [selectedGroup, branches]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await submitWebsiteEnquiry({
        memberName: memberName.trim(),
        fatherName: fatherName.trim(),
        mobileNumber: mobileNumber.replace(/\D/g, ''),
        location: location.trim(),
        address: address.trim(),
        email: email.trim(),
        groupId: typeof groupId === 'number' ? groupId : null,
        groupName: selectedGroup?.groupName ?? '',
        branchId: typeof branchId === 'number' ? branchId : null,
        branchName: selectedBranch?.branchName ?? selectedGroup?.branchName ?? '',
        chitAmount: Number(chitAmount) || selectedGroup?.totalChitValue || 0,
      });
      setSent(true);
      onDone?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return <p className="thanks">Thank you. A counsellor will call you on the number you shared.</p>;
  }

  return (
    <form className="entry-form" onSubmit={(event) => void onSubmit(event)}>
      <p className="entry-section">Branch &amp; group</p>
      <label className="entry-row">
        <span>
          Branch <em>*</em>
        </span>
        <select
          required={branches.length > 0}
          value={branchId === '' ? '' : String(branchId)}
          onChange={(event) => setBranchId(event.target.value ? Number(event.target.value) : '')}
        >
          <option value="" disabled>
            Select branch
          </option>
          {branches.map((item) => (
            <option key={item.branchId} value={item.branchId}>
              {item.branchName}
              {item.city ? ` · ${item.city}` : ''}
            </option>
          ))}
        </select>
      </label>
      <label className="entry-row">
        <span>
          Chit group <em>*</em>
        </span>
        <select
          required={groups.length > 0}
          value={groupId === '' ? '' : String(groupId)}
          onChange={(event) => setGroupId(event.target.value ? Number(event.target.value) : '')}
        >
          <option value="" disabled>
            Select a group
          </option>
          {groups.map((item) => (
            <option key={item.groupId} value={item.groupId}>
              {item.groupName}
              {item.totalChitValue ? ` · ${inr(item.totalChitValue)}` : ''}
            </option>
          ))}
        </select>
      </label>
      <label className="entry-row">
        <span>
          Chit amount <em>*</em>
        </span>
        <input name="chitAmount" required inputMode="decimal" value={chitAmount} readOnly />
      </label>

      <p className="entry-section">Member details</p>
      <label className="entry-row">
        <span>
          Member name <em>*</em>
        </span>
        <input
          required
          autoComplete="name"
          value={memberName}
          onChange={(event) => setMemberName(event.target.value)}
        />
      </label>
      <label className="entry-row">
        <span>S/o, D/o, W/o</span>
        <input value={fatherName} onChange={(event) => setFatherName(event.target.value)} />
      </label>
      <label className="entry-row">
        <span>
          Mobile <em>*</em>
        </span>
        <input
          required
          inputMode="tel"
          autoComplete="tel"
          maxLength={10}
          value={mobileNumber}
          onChange={(event) => setMobileNumber(event.target.value.replace(/\D/g, '').slice(0, 10))}
        />
      </label>
      <label className="entry-row">
        <span>
          Location <em>*</em>
        </span>
        <input
          required
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="City / area"
        />
      </label>
      <label className="entry-row wide">
        <span>Address</span>
        <textarea rows={2} value={address} onChange={(event) => setAddress(event.target.value)} />
      </label>
      <label className="entry-row">
        <span>Email</span>
        <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      {error ? <p className="join-error">{error}</p> : null}
      <button className="btn gold lg" type="submit" disabled={busy}>
        {busy ? 'Sending…' : 'Join now'}
      </button>
    </form>
  );
}
