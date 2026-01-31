import pytest
import tempfile
import os
from src.services.task_service import TaskService


class TestTaskService:
    """
    Unit tests for the TaskService.
    """

    def setup_method(self):
        """
        Set up a temporary file for each test to ensure isolation.
        """
        self.temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.json')
        self.temp_file.close()
        self.service = TaskService(self.temp_file.name)

    def teardown_method(self):
        """
        Clean up the temporary file after each test.
        """
        if os.path.exists(self.temp_file.name):
            os.remove(self.temp_file.name)

    def test_add_task_with_valid_data(self):
        """
        Test adding a task with valid data.
        """
        task_id = self.service.add_task("Test Task", "Test Description")

        assert task_id == 1
        assert len(self.service.get_all_tasks()) == 1

        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.title == "Test Task"
        assert task.description == "Test Description"
        assert task.status == "Pending"

    def test_add_task_with_default_description(self):
        """
        Test adding a task with default description.
        """
        task_id = self.service.add_task("Test Task")

        assert task_id == 1
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.description == ""

    def test_add_task_with_empty_title_raises_error(self):
        """
        Test that adding a task with an empty title raises a ValueError.
        """
        with pytest.raises(ValueError, match="Title cannot be empty"):
            self.service.add_task("", "Test Description")

    def test_add_task_with_whitespace_only_title_raises_error(self):
        """
        Test that adding a task with a whitespace-only title raises a ValueError.
        """
        with pytest.raises(ValueError, match="Title cannot be empty"):
            self.service.add_task("   ", "Test Description")

    def test_get_all_tasks_empty_initially(self):
        """
        Test that get_all_tasks returns an empty list initially.
        """
        tasks = self.service.get_all_tasks()

        assert tasks == []

    def test_get_all_tasks_returns_all_tasks(self):
        """
        Test that get_all_tasks returns all added tasks.
        """
        self.service.add_task("Task 1", "Description 1")
        self.service.add_task("Task 2", "Description 2")

        tasks = self.service.get_all_tasks()

        assert len(tasks) == 2
        assert tasks[0].title == "Task 1"
        assert tasks[1].title == "Task 2"

    def test_get_task_by_id_returns_correct_task(self):
        """
        Test that get_task_by_id returns the correct task.
        """
        task_id = self.service.add_task("Test Task", "Test Description")

        task = self.service.get_task_by_id(task_id)

        assert task is not None
        assert task.id == task_id
        assert task.title == "Test Task"

    def test_get_task_by_id_returns_none_for_nonexistent_task(self):
        """
        Test that get_task_by_id returns None for a non-existent task.
        """
        task = self.service.get_task_by_id(999)

        assert task is None

    def test_update_task_title_and_description(self):
        """
        Test updating a task's title and description.
        """
        task_id = self.service.add_task("Old Title", "Old Description")

        success = self.service.update_task(task_id, "New Title", "New Description")

        assert success is True
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.title == "New Title"
        assert task.description == "New Description"

    def test_update_task_title_only(self):
        """
        Test updating only the task's title.
        """
        task_id = self.service.add_task("Old Title", "Old Description")

        success = self.service.update_task(task_id, new_title="New Title")

        assert success is True
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.title == "New Title"
        assert task.description == "Old Description"

    def test_update_task_description_only(self):
        """
        Test updating only the task's description.
        """
        task_id = self.service.add_task("Old Title", "Old Description")

        success = self.service.update_task(task_id, new_description="New Description")

        assert success is True
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.title == "Old Title"
        assert task.description == "New Description"

    def test_update_nonexistent_task_returns_false(self):
        """
        Test that updating a non-existent task returns False.
        """
        success = self.service.update_task(999, "New Title")

        assert success is False

    def test_update_task_with_empty_title_raises_error(self):
        """
        Test that updating a task with an empty title raises a ValueError.
        """
        task_id = self.service.add_task("Old Title", "Old Description")

        with pytest.raises(ValueError, match="Title cannot be empty"):
            self.service.update_task(task_id, new_title="")

    def test_delete_task_removes_task(self):
        """
        Test that deleting a task removes it from the service.
        """
        task_id = self.service.add_task("Test Task", "Test Description")

        success = self.service.delete_task(task_id)

        assert success is True
        assert self.service.get_task_by_id(task_id) is None
        assert len(self.service.get_all_tasks()) == 0

    def test_delete_nonexistent_task_returns_false(self):
        """
        Test that deleting a non-existent task returns False.
        """
        success = self.service.delete_task(999)

        assert success is False

    def test_mark_task_complete_changes_status(self):
        """
        Test that marking a task as complete changes its status.
        """
        task_id = self.service.add_task("Test Task", "Test Description")

        success = self.service.mark_task_complete(task_id)

        assert success is True
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.status == "Complete"

    def test_mark_task_incomplete_changes_status(self):
        """
        Test that marking a task as incomplete changes its status.
        """
        task_id = self.service.add_task("Test Task", "Test Description")

        # First mark as complete
        self.service.mark_task_complete(task_id)

        # Then mark as incomplete
        success = self.service.mark_task_incomplete(task_id)

        assert success is True
        task = self.service.get_task_by_id(task_id)
        assert task is not None
        assert task.status == "Pending"

    def test_mark_nonexistent_task_returns_false(self):
        """
        Test that marking a non-existent task returns False.
        """
        success = self.service.mark_task_complete(999)

        assert success is False