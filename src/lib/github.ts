export const revalidate = 3600;

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics: string[];
}

export async function getPinnedRepos(): Promise<GitHubRepo[]> {
  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    };
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      'https://api.github.com/users/KoenVorsters/repos?sort=stars&per_page=6',
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];

    const data = await res.json() as GitHubRepo[];
    return data;
  } catch {
    return [];
  }
}
