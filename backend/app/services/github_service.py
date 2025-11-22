import httpx
from typing import Optional


class GitHubService:
    def __init__(self, access_token: str):
        self.access_token = access_token
        self.base_url = "https://api.github.com"
        self.headers = {
            "Authorization": f"Bearer {access_token}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28"
        }
    
    async def get_user(self) -> dict:
        """Get authenticated user info"""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/user",
                headers=self.headers
            )
            response.raise_for_status()
            return response.json()
    
    async def get_repos(self, per_page: int = 30, page: int = 1) -> list:
        """Get user's repositories"""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/user/repos",
                headers=self.headers,
                params={
                    "per_page": per_page,
                    "page": page,
                    "sort": "updated",
                    "direction": "desc"
                }
            )
            response.raise_for_status()
            return response.json()
    
    async def get_repo_workflows(self, owner: str, repo: str) -> dict:
        """Get workflows for a repository"""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/repos/{owner}/{repo}/actions/workflows",
                headers=self.headers
            )
            response.raise_for_status()
            return response.json()
    
    async def get_workflow_runs(
        self, 
        owner: str, 
        repo: str, 
        workflow_id: Optional[int] = None,
        per_page: int = 10
    ) -> dict:
        """Get workflow runs for a repository"""
        async with httpx.AsyncClient() as client:
            url = f"{self.base_url}/repos/{owner}/{repo}/actions/runs"
            params = {"per_page": per_page}
            
            if workflow_id:
                url = f"{self.base_url}/repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs"
            
            response = await client.get(url, headers=self.headers, params=params)
            response.raise_for_status()
            return response.json()
    
    async def get_workflow_run_jobs(self, owner: str, repo: str, run_id: int) -> dict:
        """Get jobs for a specific workflow run"""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/repos/{owner}/{repo}/actions/runs/{run_id}/jobs",
                headers=self.headers
            )
            response.raise_for_status()
            return response.json()
    
    async def get_job_logs(self, owner: str, repo: str, job_id: int) -> str:
        """Get logs for a specific job"""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/repos/{owner}/{repo}/actions/jobs/{job_id}/logs",
                headers=self.headers,
                follow_redirects=True
            )
            response.raise_for_status()
            return response.text
