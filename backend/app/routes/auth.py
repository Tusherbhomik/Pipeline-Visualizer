from fastapi import APIRouter, HTTPException, Query, Request
from fastapi.responses import RedirectResponse
import httpx

from ..config import get_settings

router = APIRouter(prefix="/auth", tags=["auth"])
settings = get_settings()


def get_callback_url(request: Request) -> str:
    """Generate callback URL based on request origin"""
    # Use X-Forwarded headers if behind proxy (Render)
    proto = request.headers.get("x-forwarded-proto", "http")
    host = request.headers.get("x-forwarded-host", request.headers.get("host", "localhost:8000"))
    return f"{proto}://{host}/auth/callback"


@router.get("/login")
async def login(request: Request):
    """Redirect user to GitHub OAuth authorization page"""
    callback_url = get_callback_url(request)
    
    params = {
        "client_id": settings.github_client_id,
        "redirect_uri": callback_url,
        "scope": "repo read:user workflow",
        "state": "random_state_string"  # In production, use a secure random string
    }
    
    query_string = "&".join(f"{k}={v}" for k, v in params.items())
    authorization_url = f"{settings.github_authorize_url}?{query_string}"
    
    return RedirectResponse(url=authorization_url)


@router.get("/callback")
async def callback(request: Request, code: str = Query(...), state: str = Query(None)):
    """Handle GitHub OAuth callback and exchange code for access token"""
    callback_url = get_callback_url(request)
    
    # Exchange code for access token
    async with httpx.AsyncClient() as client:
        response = await client.post(
            settings.github_token_url,
            data={
                "client_id": settings.github_client_id,
                "client_secret": settings.github_client_secret,
                "code": code,
                "redirect_uri": callback_url
            },
            headers={"Accept": "application/json"}
        )
        
        if response.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to get access token")
        
        token_data = response.json()
        
        if "error" in token_data:
            raise HTTPException(
                status_code=400, 
                detail=token_data.get("error_description", "OAuth error")
            )
        
        access_token = token_data.get("access_token")
        
        # Redirect to frontend with token
        # In production, use httpOnly cookies or a more secure method
        return RedirectResponse(
            url=f"{settings.frontend_url}/auth/success?token={access_token}"
        )


@router.get("/user")
async def get_current_user(token: str = Query(...)):
    """Get current user info using access token"""
    from ..services import GitHubService
    
    try:
        github = GitHubService(token)
        user = await github.get_user()
        return user
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="Invalid token")
