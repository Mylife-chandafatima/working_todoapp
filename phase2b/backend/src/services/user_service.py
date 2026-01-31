"""
User service layer for authentication operations.

This module handles user registration, authentication, and related operations
with proper security measures.
"""

from sqlmodel import Session, select
from typing import Optional

from src.models.user import User, UserCreate, UserLogin
from src.schemas.auth import CurrentUser


class UserService:
    """
    Service class for user-related operations.
    """

    @staticmethod
    def get_user_by_email(db: Session, email: str) -> Optional[User]:
        """
        Retrieve a user by their email address.

        Args:
            db: Database session
            email: User's email address

        Returns:
            User object if found, None otherwise
        """
        statement = select(User).where(User.email == email)
        return db.exec(statement).first()

    @staticmethod
    def create_user(db: Session, user_data: UserCreate) -> User:
        """
        Create a new user with hashed password.

        Args:
            db: Database session
            user_data: User creation data including email and plaintext password

        Returns:
            Created User object
        """
        # Import pwd_context to hash the password
        from src.models.user import pwd_context

        # Truncate password to 72 characters to comply with bcrypt limitations
        password_to_hash = user_data.password[:72] if len(user_data.password) > 72 else user_data.password
        hashed_password = pwd_context.hash(password_to_hash)

        # Create user object with hashed password
        db_user = User(
            email=user_data.email,
            name=user_data.name,
            hashed_password=hashed_password
        )

        # Add to database
        db.add(db_user)
        db.commit()
        db.refresh(db_user)

        return db_user

    @staticmethod
    def authenticate_user(db: Session, email: str, password: str) -> Optional[User]:
        """
        Authenticate a user by email and password.

        Args:
            db: Database session
            email: User's email address
            password: User's plaintext password

        Returns:
            User object if credentials are valid, None otherwise
        """
        user = UserService.get_user_by_email(db, email)
        if not user:
            # To prevent timing attacks, we should still hash the password
            # even if the user doesn't exist
            from src.models.user import pwd_context
            # Truncate password to 72 characters to comply with bcrypt limitations
            password_to_hash = password[:72] if len(password) > 72 else password
            pwd_context.hash(password_to_hash)
            return None

        # Truncate password to 72 characters to comply with bcrypt limitations
        password_to_verify = password[:72] if len(password) > 72 else password
        if not user.verify_password(password_to_verify):
            return None

        return user

    @staticmethod
    def get_current_user_info(user: User) -> CurrentUser:
        """
        Convert a User model to CurrentUser schema for JWT payload.

        Args:
            user: User model instance

        Returns:
            CurrentUser schema with user information
        """
        return CurrentUser(
            user_id=str(user.id),
            email=user.email
        )