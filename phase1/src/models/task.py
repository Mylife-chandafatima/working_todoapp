from typing import Optional
from dataclasses import dataclass


@dataclass
class Task:
    """
    Represents a single task in the todo application.
    
    Attributes:
        id (int): Unique identifier for the task
        title (str): Title of the task (required, cannot be empty)
        description (str): Detailed description of the task (optional)
        status (str): Current status of the task, either "Pending" or "Complete"
    """
    id: int
    title: str
    description: Optional[str] = ""
    status: str = "Pending"

    def __post_init__(self):
        """
        Validates the task after initialization.
        Ensures that the title is not empty.
        """
        if not self.title or not self.title.strip():
            raise ValueError("Title cannot be empty")
        
        if self.status not in ["Pending", "Complete"]:
            raise ValueError("Status must be either 'Pending' or 'Complete'")