"""
Response schemas for API endpoints.

This module defines the structure of API responses for tasks and other entities.
"""

from typing import List, Optional
from datetime import datetime

from pydantic import BaseModel
from src.models.task import TaskBase


class TaskResponse(TaskBase):
    """
    Response schema for task data.

    Used by all endpoints returning task objects.
    """
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_orm(cls, task):
        """Convert a Task ORM object to TaskResponse schema."""
        return cls(
            id=task.id,
            user_id=task.user_id,
            title=task.title,
            description=task.description,
            completed=task.completed,
            due_date=task.due_date,
            due_date_end=task.due_date_end,
            priority=task.priority,
            category=task.category,
            created_at=task.created_at,
            updated_at=task.updated_at
        )


class TaskListResponse(BaseModel):
    """
    Response schema for listing tasks.

    GET /api/{user_id}/tasks
    """
    data: List[TaskResponse]