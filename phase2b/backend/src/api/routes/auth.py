"""
Authentication API routes.

This module provides authentication endpoints for session management.
"""

from datetime import timedelta
from typing import Dict, Optional

from fastapi import APIRouter, Depends, HTTPException, Security, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import jwt
from sqlmodel import Session, select

from src.db import get_db
from src.middleware.jwt import verify_jwt_token
from src.models.user import UserCreate, UserLogin, UserPublic, User
from src.services.user_service import UserService

security = HTTPBearer(auto_error=False)

router = APIRouter(prefix="/api/auth", tags=["auth"])

# JWT Configuration
from src.middleware.jwt import BETTER_AUTH_SECRET, ALGORITHM

# Token expiration (can be adjusted as needed)
ACCESS_TOKEN_EXPIRE_MINUTES = 30


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """
    Create a JWT access token.

    Args:
        data: Data to encode in the token
        expires_delta: Expiration time delta (defaults to 30 minutes)

    Returns:
        Encoded JWT token string
    """
    to_encode = data.copy()
    if expires_delta:
        from datetime import datetime
        expire = datetime.utcnow() + expires_delta
    else:
        from datetime import datetime
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, BETTER_AUTH_SECRET, algorithm=ALGORITHM)
    return encoded_jwt


class SignUpRequest(UserCreate):
    pass


class SignUpResponse(UserPublic):
    message: str = "User created successfully"


class SignInRequest(UserLogin):
    pass


class SignInResponse(UserPublic):
    access_token: str
    token_type: str = "bearer"
    message: str = "Sign in successful"


class SessionResponse(UserPublic):
    pass


@router.post("/sign-up/email", response_model=SignUpResponse, status_code=status.HTTP_201_CREATED)
async def sign_up_email(
    request: SignUpRequest,
    db: Session = Depends(get_db)
) -> SignUpResponse:
    """
    Sign up with email and password.

    Creates a new user account with the provided credentials.
    """
    # Check if user already exists
    existing_user = UserService.get_user_by_email(db, request.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Create new user
    db_user = UserService.create_user(db, request)

    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(db_user.id), "userId": str(db_user.id), "email": db_user.email},
        expires_delta=access_token_expires
    )

    # Return user info with token
    return SignUpResponse(
        id=db_user.id,
        email=db_user.email,
        name=db_user.name,
        access_token=access_token,
        message="User created successfully"
    )


@router.post("/sign-in/email", response_model=SignInResponse, status_code=status.HTTP_200_OK)
async def sign_in_email(
    request: SignInRequest,
    db: Session = Depends(get_db)
) -> SignInResponse:
    """
    Sign in with email and password.

    Authenticates user credentials and returns an access token.
    """
    user = UserService.authenticate_user(db, request.email, request.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Inactive user account",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(user.id), "userId": str(user.id), "email": user.email},
        expires_delta=access_token_expires
    )

    return SignInResponse(
        id=user.id,
        email=user.email,
        name=user.name,
        access_token=access_token
    )


@router.post("/sign-out", status_code=status.HTTP_200_OK)
async def sign_out():
    """
    Sign out the current user.

    Note: With Better Auth, sign-out is typically handled on the frontend
    by clearing the session/token. This endpoint is provided for compatibility.
    """
    return {"message": "Sign out successful"}


@router.get("/get-session", response_model=SessionResponse)
async def get_session(
    credentials: Optional[HTTPAuthorizationCredentials] = Security(security),
    db: Session = Depends(get_db)
) -> SessionResponse:
    """
    Get current user session from JWT token.

    Returns the authenticated user's information from the JWT token if present.
    Returns null if no valid token is provided.
    """
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No authorization token provided",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        current_user_data = verify_jwt_token(credentials)

        # Get user from database using the user_id from JWT
        user_id = int(current_user_data["user_id"])
        statement = select(User).where(User.id == user_id)
        user = db.exec(statement).first()

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
                headers={"WWW-Authenticate": "Bearer"},
            )

        return SessionResponse(
            id=user.id,
            email=user.email,
            name=user.name
        )
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
            headers={"WWW-Authenticate": "Bearer"},
        )