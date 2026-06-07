const ZOHO_API_BASE = process.env.ZOHO_API_BASE_URL ?? "https://projectsapi.zoho.com/restapi";

export interface ZohoProject {
  id: string;
  name: string;
  description: string;
  status: string;
  owner_name: string;
  created_date_long: number;
  updated_date_long: number;
  task_count: { open: number; closed: number };
  bug_count: { open: number; closed: number };
  percent: number;
  start_date_long?: number;
  end_date_long?: number;
  link: { self: { url: string } };
}

interface ZohoPortal {
  id: string;
  name: string;
  default: boolean;
}

async function zohoFetch<T>(path: string): Promise<T> {
  const accessToken = process.env.ZOHO_ACCESS_TOKEN;
  if (!accessToken) throw new Error("ZOHO_ACCESS_TOKEN is not set");

  const res = await fetch(`${ZOHO_API_BASE}${path}`, {
    headers: {
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Zoho API error ${res.status}: ${text}`);
  }

  return res.json() as Promise<T>;
}

export async function getPortalId(): Promise<string> {
  const portalId = process.env.ZOHO_PORTAL_ID;
  if (portalId) return portalId;

  const data = await zohoFetch<{ portals: ZohoPortal[] }>("/portals/");
  const defaultPortal = data.portals.find((p) => p.default) ?? data.portals[0];
  if (!defaultPortal) throw new Error("No Zoho portals found");
  return defaultPortal.id;
}

export async function getProjects(): Promise<ZohoProject[]> {
  const portalId = await getPortalId();
  const data = await zohoFetch<{ projects: ZohoProject[] }>(
    `/portal/${portalId}/projects/?status=all&range=100`
  );
  return data.projects ?? [];
}
