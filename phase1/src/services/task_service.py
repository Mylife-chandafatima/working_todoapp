import json
import os
from typing import Dict, List, Optional
from ..models.task import Task


class TaskService:
    """
    Service class to handle business logic for tasks.
    Manages file-based storage of tasks with in-memory caching.
    """

    def __init__(self, storage_file: str = "tasks.json"):
        """
        Initializes the TaskService with file-based storage.

        Args:
            storage_file (str): Path to the file where tasks will be stored
        """
        self._storage_file = storage_file
        self._tasks: Dict[int, Task] = {}
        self._next_id = 1
        self._load_tasks()

    def _load_tasks(self):
        """
        Loads tasks from the storage file if it exists.
        """
        if os.path.exists(self._storage_file):
            try:
                with open(self._storage_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    tasks_data = data.get('tasks', {})
                    self._next_id = data.get('next_id', 1)

                    # Reconstruct Task objects from the stored data
                    for task_id_str, task_data in tasks_data.items():
                        task_id = int(task_id_str)
                        self._tasks[task_id] = Task(
                            id=task_id,
                            title=task_data['title'],
                            description=task_data['description'],
                            status=task_data['status']
                        )
                        # Update next_id if needed
                        if task_id >= self._next_id:
                            self._next_id = task_id + 1
            except (json.JSONDecodeError, KeyError, ValueError):
                # If there's an error loading the file, start with empty tasks
                self._tasks = {}
                self._next_id = 1

    def _save_tasks(self):
        """
        Saves tasks to the storage file.
        """
        # Prepare data for serialization
        tasks_data = {}
        for task_id, task in self._tasks.items():
            tasks_data[task_id] = {
                'id': task.id,
                'title': task.title,
                'description': task.description,
                'status': task.status
            }

        data = {
            'tasks': tasks_data,
            'next_id': self._next_id
        }

        with open(self._storage_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)

    def add_task(self, title: str, description: str = "") -> int:
        """
        Adds a new task to the storage.

        Args:
            title (str): Title of the task (required)
            description (str): Description of the task (optional)

        Returns:
            int: The ID of the newly created task

        Raises:
            ValueError: If the title is empty
        """
        # Validate title is not empty
        if not title or not title.strip():
            raise ValueError("Title cannot be empty")

        # Create a new task with a unique ID
        task_id = self._next_id
        task = Task(id=task_id, title=title.strip(), description=description, status="Pending")

        # Store the task in memory
        self._tasks[task_id] = task

        # Increment the ID counter for the next task
        self._next_id += 1

        # Save to file
        self._save_tasks()

        return task_id

    def get_all_tasks(self) -> List[Task]:
        """
        Retrieves all tasks from storage.

        Returns:
            List[Task]: A list of all tasks
        """
        return list(self._tasks.values())

    def get_task_by_id(self, task_id: int) -> Optional[Task]:
        """
        Retrieves a task by its ID.

        Args:
            task_id (int): The ID of the task to retrieve

        Returns:
            Task or None: The task if found, None otherwise
        """
        return self._tasks.get(task_id)

    def update_task(self, task_id: int, new_title: Optional[str] = None, new_description: Optional[str] = None) -> bool:
        """
        Updates an existing task's title and/or description.

        Args:
            task_id (int): The ID of the task to update
            new_title (str, optional): New title for the task
            new_description (str, optional): New description for the task

        Returns:
            bool: True if the task was updated, False if the task was not found
        """
        task = self.get_task_by_id(task_id)
        if task is None:
            return False

        # Update title if provided
        if new_title is not None:
            new_title = new_title.strip()
            if not new_title:
                raise ValueError("Title cannot be empty")
            task.title = new_title

        # Update description if provided
        if new_description is not None:
            task.description = new_description

        # Save to file
        self._save_tasks()

        return True

    def delete_task(self, task_id: int) -> bool:
        """
        Deletes a task by its ID.

        Args:
            task_id (int): The ID of the task to delete

        Returns:
            bool: True if the task was deleted, False if the task was not found
        """
        if task_id in self._tasks:
            del self._tasks[task_id]
            # Save to file
            self._save_tasks()
            return True
        return False

    def mark_task_complete(self, task_id: int) -> bool:
        """
        Marks a task as complete.

        Args:
            task_id (int): The ID of the task to mark as complete

        Returns:
            bool: True if the task was updated, False if the task was not found
        """
        task = self.get_task_by_id(task_id)
        if task is None:
            return False

        task.status = "Complete"
        # Save to file
        self._save_tasks()
        return True

    def mark_task_incomplete(self, task_id: int) -> bool:
        """
        Marks a task as incomplete (pending).

        Args:
            task_id (int): The ID of the task to mark as incomplete

        Returns:
            bool: True if the task was updated, False if the task was not found
        """
        task = self.get_task_by_id(task_id)
        if task is None:
            return False

        task.status = "Pending"
        # Save to file
        self._save_tasks()
        return True