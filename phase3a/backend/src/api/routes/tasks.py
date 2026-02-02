"""
Task API routes for CRUD operations.

This module implements the three-layer security architecture:
1. JWT Verification: verify_jwt_token dependency
2. Path Validation: Verify user_id in path matches JWT
3. Query Filtering: All queries filter by authenticated user_id

CRITICAL: This enforces user isolation at the API level.
"""

from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

from src.db import get_db
from src.middleware.jwt import verify_jwt_token
from src.models.task import Task, TaskCreate, TaskUpdate, TaskPatch, Task as TaskModel
from src.schemas.responses import TaskResponse, TaskListResponse

router = APIRouter(prefix="/api/{user_id}", tags=["tasks"])


@router.post("/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    user_id: str,
    task_data: TaskCreate,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Create a new task for the authenticated user.

    SECURITY LAYERS:
    1. JWT Verification: verify_jwt_token ensures valid token
    2. Path Validation: Verify user_id in path matches JWT
    3. Query Filtering: Service uses JWT user_id (not path parameter)

    Args:
        user_id: User ID from path parameter
        task_data: Task creation data (title, description)
        current_user: Authenticated user from JWT token
        db: Database session

    Returns:
        TaskResponse: Created task with id, user_id, timestamps

    Raises:
        HTTPException: 403 if path user_id doesn't match JWT user_id
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Use JWT user_id (not path parameter) for database operations
    task = TaskModel(
        **task_data.dict(),
        user_id=current_user["user_id"]  # CRITICAL: Use authenticated user_id
    )
    db.add(task)
    db.commit()
    db.refresh(task)

    return TaskResponse.from_orm(task)


@router.get("/tasks", response_model=TaskListResponse)
async def get_tasks(
    user_id: str,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> TaskListResponse:
    """
    Retrieve all tasks for the authenticated user.

    SECURITY LAYERS:
    1. JWT Verification: verify_jwt_token ensures valid token
    2. Path Validation: Verify user_id in path matches JWT
    3. Query Filtering: Service filters by JWT user_id

    Args:
        user_id: User ID from path parameter
        current_user: Authenticated user from JWT token
        db: Database session

    Returns:
        TaskListResponse: List of user's tasks

    Raises:
        HTTPException: 403 if path user_id doesn't match JWT user_id
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Filter by JWT user_id (not path parameter)
    statement = select(TaskModel).where(TaskModel.user_id == current_user["user_id"])
    tasks = db.exec(statement).all()

    return TaskListResponse(data=[TaskResponse.from_orm(task) for task in tasks])


@router.get("/tasks/{task_id}", response_model=TaskResponse)
async def get_task(
    user_id: str,
    task_id: int,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Retrieve a specific task by ID.

    SECURITY: Returns 404 (not 403) if task belongs to another user (anti-enumeration).

    Args:
        user_id: User ID from path parameter
        task_id: Task ID to retrieve
        current_user: Authenticated user from JWT token
        db: Database session

    Returns:
        TaskResponse: Task data

    Raises:
        HTTPException: 403 if user_id mismatch, 404 if task not found
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Query by both user_id and task_id (prevents enumeration)
    statement = select(TaskModel).where(
        TaskModel.user_id == current_user["user_id"],
        TaskModel.id == task_id
    )
    task = db.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return TaskResponse.from_orm(task)


@router.put("/tasks/{task_id}", response_model=TaskResponse)
async def update_task(
    user_id: str,
    task_id: int,
    task_data: TaskUpdate,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Update a task's title and description (full replacement).

    Args:
        user_id: User ID from path parameter
        task_id: Task ID to update
        task_data: Updated task data
        current_user: Authenticated user from JWT token
        db: Database session

    Returns:
        TaskResponse: Updated task data

    Raises:
        HTTPException: 403 if user_id mismatch, 404 if task not found
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Query by both user_id and task_id
    statement = select(TaskModel).where(
        TaskModel.user_id == current_user["user_id"],
        TaskModel.id == task_id
    )
    task = db.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update task with new data
    for field, value in task_data.dict(exclude_unset=True).items():
        setattr(task, field, value)

    db.add(task)
    db.commit()
    db.refresh(task)

    return TaskResponse.from_orm(task)


@router.patch("/tasks/{task_id}", response_model=TaskResponse)
async def patch_task(
    user_id: str,
    task_id: int,
    task_data: TaskPatch,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Patch a task's completion status (partial update).

    Args:
        user_id: User ID from path parameter
        task_id: Task ID to patch
        task_data: Patch data (completed status)
        current_user: Authenticated user from JWT token
        db: Database session

    Returns:
        TaskResponse: Patched task data

    Raises:
        HTTPException: 403 if user_id mismatch, 404 if task not found
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Query by both user_id and task_id
    statement = select(TaskModel).where(
        TaskModel.user_id == current_user["user_id"],
        TaskModel.id == task_id
    )
    task = db.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update task with patch data
    for field, value in task_data.dict(exclude_unset=True).items():
        setattr(task, field, value)

    db.add(task)
    db.commit()
    db.refresh(task)

    return TaskResponse.from_orm(task)


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    user_id: str,
    task_id: int,
    current_user: dict = Depends(verify_jwt_token),
    db: Session = Depends(get_db)
) -> None:
    """
    Delete a task (hard delete).

    Args:
        user_id: User ID from path parameter
        task_id: Task ID to delete
        current_user: Authenticated user from JWT token
        db: Database session

    Raises:
        HTTPException: 403 if user_id mismatch, 404 if task not found
    """
    # SECURITY: Verify path user_id matches JWT user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User ID mismatch - access denied"
        )

    # SECURITY: Query by both user_id and task_id
    statement = select(TaskModel).where(
        TaskModel.user_id == current_user["user_id"],
        TaskModel.id == task_id
    )
    task = db.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    db.delete(task)
    db.commit()