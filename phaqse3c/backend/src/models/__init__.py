"""
SQLModel registry for metadata.

This module registers all SQLModel entities for database operations.
"""

# Import all models to register them with SQLModel's metadata
from .task import Task  # noqa: F401
from .user import User  # noqa: F401

__all__ = ["User", "Task"]