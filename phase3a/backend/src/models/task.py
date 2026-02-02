"""
Task model for SQLModel ORM.

This module defines the Task entity with user isolation enforced through
indexed user_id field for security and performance.
"""

from datetime import datetime
from typing import TYPE_CHECKING, Optional

from sqlmodel import Field, SQLModel

if TYPE_CHECKING:
    pass


class TaskBase(SQLModel):
    """
    Base fields for Task model.

    Attributes:
        title: Task title (required, max 200 characters)
        description: Optional task description (max 1000 characters)
        completed: Task completion status (default: false)
        due_date: Optional due date start for the task (ISO 8601 datetime)
        due_date_end: Optional due date end for the task (ISO 8601 datetime)
        priority: Optional priority level (low, medium, high)
        category: Optional category/tag for the task (max 100 characters)
    """
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)
    due_date: Optional[datetime] = Field(default=None)
    due_date_end: Optional[datetime] = Field(default=None)
    priority: Optional[str] = Field(default=None, regex="^(low|medium|high)$", max_length=10)
    category: Optional[str] = Field(default=None, max_length=100)


class Task(TaskBase, table=True):
    """
    Task model representing a user's work item.

    This model enforces user isolation at the database level through the
    user_id foreign key field. All queries MUST filter by user_id.

    Attributes:
        id: Auto-increment primary key
        user_id: Foreign key to user (from Better Auth JWT) - INDEXED
        created_at: Timestamp when task was created (UTC)
        updated_at: Timestamp when task was last modified (UTC)
        title: Task title (required, max 200 characters)
        description: Optional task description (max 1000 characters)
        completed: Task completion status (default: false)
        due_date: Optional due date start for the task (ISO 8601 datetime)
        due_date_end: Optional due date end for the task (ISO 8601 datetime)
        priority: Optional priority level (low, medium, high)
        category: Optional category/tag for the task (max 100 characters)
    """
    __tablename__ = "tasks"

    id: Optional[int] = Field(default=None, primary_key=True)

    # User Isolation (CRITICAL: All queries MUST filter by this field)
    user_id: str = Field(index=True, max_length=255, description="User ID from Better Auth JWT token")

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column_kwargs={"onupdate": datetime.utcnow}
    )


class TaskCreate(TaskBase):
    """
    Schema for creating a new task.

    All fields from TaskBase are inherited.
    User ID is provided separately in the path parameter.
    """
    pass


class TaskUpdate(TaskBase):
    """
    Schema for updating a task (full replacement).

    All fields from TaskBase are inherited.
    Used by PUT /api/{user_id}/tasks/{id} endpoint.
    """
    pass


class TaskPatch(SQLModel):
    """
    Schema for patching a task (partial update).

    Currently only supports toggling completion status.
    Used by PATCH /api/{user_id}/tasks/{id} endpoint.
    """
    completed: bool = Field(description="Task completion status (required)")