import pytest
from src.models.task import Task


class TestTaskModel:
    """
    Unit tests for the Task model.
    """
    
    def test_task_creation_with_valid_data(self):
        """
        Test creating a task with valid data.
        """
        task = Task(id=1, title="Test Task", description="Test Description", status="Pending")
        
        assert task.id == 1
        assert task.title == "Test Task"
        assert task.description == "Test Description"
        assert task.status == "Pending"
    
    def test_task_creation_with_default_status(self):
        """
        Test creating a task with default status.
        """
        task = Task(id=1, title="Test Task", description="Test Description")
        
        assert task.status == "Pending"
    
    def test_task_creation_with_default_description(self):
        """
        Test creating a task with default description.
        """
        task = Task(id=1, title="Test Task")
        
        assert task.description == ""
    
    def test_task_creation_with_empty_title_raises_error(self):
        """
        Test that creating a task with an empty title raises a ValueError.
        """
        with pytest.raises(ValueError, match="Title cannot be empty"):
            Task(id=1, title="", description="Test Description")
    
    def test_task_creation_with_whitespace_only_title_raises_error(self):
        """
        Test that creating a task with a whitespace-only title raises a ValueError.
        """
        with pytest.raises(ValueError, match="Title cannot be empty"):
            Task(id=1, title="   ", description="Test Description")
    
    def test_task_creation_with_invalid_status_raises_error(self):
        """
        Test that creating a task with an invalid status raises a ValueError.
        """
        with pytest.raises(ValueError, match="Status must be either 'Pending' or 'Complete'"):
            Task(id=1, title="Test Task", description="Test Description", status="Invalid")