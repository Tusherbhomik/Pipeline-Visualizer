from fastapi import APIRouter, HTTPException, Query, Header
from typing import Optional
import httpx

from ..services import GitHubService

router = APIRouter(prefix="/github", tags=["github"])


def get_token(authorization: str = Header(...)) -> str:
    """Extract token from Authorization header"""
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    return authorization.replace("Bearer ", "")


@router.get("/repos")
async def get_repos(
    authorization: str = Header(...),
    per_page: int = Query(30, ge=1, le=100),
    page: int = Query(1, ge=1)
):
    """Get user's repositories"""
    token = get_token(authorization)
    
    try:
        github = GitHubService(token)
        repos = await github.get_repos(per_page=per_page, page=page)
        
        # Filter to only include repos with potential workflows
        return [
            {
                "id": repo["id"],
                "name": repo["name"],
                "full_name": repo["full_name"],
                "owner": repo["owner"]["login"],
                "private": repo["private"],
                "html_url": repo["html_url"],
                "description": repo["description"],
                "updated_at": repo["updated_at"],
                "language": repo["language"],
                "default_branch": repo["default_branch"]
            }
            for repo in repos
        ]
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="GitHub API error")


@router.get("/repos/{owner}/{repo}/workflows")
async def get_workflows(
    owner: str,
    repo: str,
    authorization: str = Header(...)
):
    """Get workflows for a repository"""
    token = get_token(authorization)
    
    try:
        github = GitHubService(token)
        workflows = await github.get_repo_workflows(owner, repo)
        return workflows
    except httpx.HTTPStatusError as e:
        if e.response.status_code == 404:
            return {"total_count": 0, "workflows": []}
        raise HTTPException(status_code=e.response.status_code, detail="GitHub API error")


@router.get("/repos/{owner}/{repo}/runs")
async def get_workflow_runs(
    owner: str,
    repo: str,
    authorization: str = Header(...),
    workflow_id: Optional[int] = Query(None),
    per_page: int = Query(10, ge=1, le=100)
):
    """Get workflow runs for a repository"""
    token = get_token(authorization)
    
    try:
        github = GitHubService(token)
        runs = await github.get_workflow_runs(
            owner, repo, 
            workflow_id=workflow_id, 
            per_page=per_page
        )
        return runs
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="GitHub API error")


@router.get("/repos/{owner}/{repo}/runs/{run_id}/jobs")
async def get_run_jobs(
    owner: str,
    repo: str,
    run_id: int,
    authorization: str = Header(...)
):
    """Get jobs for a specific workflow run"""
    token = get_token(authorization)
    
    try:
        github = GitHubService(token)
        jobs = await github.get_workflow_run_jobs(owner, repo, run_id)
        return jobs
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="GitHub API error")


@router.get("/repos/{owner}/{repo}/jobs/{job_id}/logs")
async def get_job_logs(
    owner: str,
    repo: str,
    job_id: int,
    authorization: str = Header(...)
):
    """Get logs for a specific job"""
    token = get_token(authorization)
    
    try:
        github = GitHubService(token)
        logs = await github.get_job_logs(owner, repo, job_id)
        return {"logs": logs}
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="GitHub API error")
