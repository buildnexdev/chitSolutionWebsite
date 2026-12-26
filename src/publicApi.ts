export const API_URL = (
  import.meta.env.VITE_API_URL ?? 'https://chit-api.buildnexdev.in/api'
).replace(/\/$/, '');

export type PublicChitGroup = {
  groupId: number;
  groupCode: string;
  groupName: string;
  branchName: string | null;
  location: string | null;
  chitType: string | null;
  numberOfMembers: number;
  enrolledMembers: number;
  totalChitValue: number;
  monthlySubscriptionAmount: number;
  chitDurationMonths: number;
  groupStatus: string | null;
};

const unwrap = <T>(payload: unknown): T => {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
};

export async function fetchPublicChitGroups(): Promise<PublicChitGroup[]> {
  const response = await fetch(`${API_URL}/public/chit-groups`);
  if (!response.ok) throw new Error('Unable to load groups.');
  const payload = await response.json();
  const rows = unwrap<PublicChitGroup[]>(payload);
  return Array.isArray(rows) ? rows : [];
}

export async function submitWebsiteEnquiry(body: {
  memberName: string;
  mobileNumber: string;
  location: string;
  groupId: number | null;
  groupName: string;
  chitAmount: number;
}) {
  const response = await fetch(`${API_URL}/public/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'message' in payload
        ? String((payload as { message: string }).message)
        : 'Unable to submit enquiry.';
    throw new Error(message);
  }
  return unwrap(payload);
}
