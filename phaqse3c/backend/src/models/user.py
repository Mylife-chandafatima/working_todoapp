"""
User model for SQLModel ORM.

This module defines the User entity for authentication purposes.
"""

from datetime import datetime
from typing import Optional

from sqlmodel import Field, SQLModel
from passlib.context import CryptContext


# Initialize password context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserBase(SQLModel):
    """
    Base fields for User model.
    """
    email: str = Field(unique=True, index=True, max_length=255)
    name: Optional[str] = Field(default=None, max_length=255)


class User(UserBase, table=True):
    """
    User model representing an authenticated user.

    Attributes:
        id: Auto-increment primary key
        email: User's email address (unique, indexed)
        name: Optional user name (max 255 characters)
        hashed_password: Hashed password stored in the database
        is_active: Whether the user account is active
        created_at: Timestamp when user was created (UTC)
        updated_at: Timestamp when user was last modified (UTC)
    """
    __tablename__ = "users"

    id: Optional[int] = Field(default=None, primary_key=True)

    hashed_password: str = Field(max_length=255)
    is_active: bool = Field(default=True)

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column_kwargs={"onupdate": datetime.utcnow}
    )

    def verify_password(self, plain_password: str) -> bool:
        """
        Verify a plaintext password against the hashed password.

        Args:
            plain_password: The plaintext password to verify

        Returns:
            bool: True if password matches, False otherwise
        """
        # Truncate password to 72 characters to comply with bcrypt limitations
        password_to_verify = plain_password[:72] if len(plain_password) > 72 else plain_password
        return pwd_context.verify(password_to_verify, self.hashed_password)


class UserCreate(UserBase):
    """
    Schema for creating a new user.

    Attributes:
        email: User's email address
        password: User's plaintext password
        name: Optional user name
    """
    password: str


class UserRegister(UserBase):
    """
    Schema for registering a new user (with name as optional).

    Attributes:
        email: User's email address
        password: User's plaintext password
        name: Optional user name
    """
    password: str


class UserLogin(SQLModel):
    """
    Schema for user login.

    Attributes:
        email: User's email address
        password: User's plaintext password
    """
    email: str
    password: str


class UserPublic(UserBase):
    """
    Public representation of a user (without sensitive data).

    Attributes:
        id: User's unique identifier
        email: User's email address
        name: Optional user name
    """
    id: int