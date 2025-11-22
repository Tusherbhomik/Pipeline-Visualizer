from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    github_client_id: str
    github_client_secret: str
    frontend_url: str = "http://localhost:5173"
    secret_key: str = "dev-secret-key"
    
    # GitHub OAuth URLs
    github_authorize_url: str = "https://github.com/login/oauth/authorize"
    github_token_url: str = "https://github.com/login/oauth/access_token"
    github_api_url: str = "https://api.github.com"
    
    class Config:
        env_file = ".env"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
