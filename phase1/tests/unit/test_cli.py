import pytest
import io
import sys
import tempfile
import os
from contextlib import redirect_stdout
from src.cli.main import TodoCLI


class TestTodoCLI:
    """
    Unit tests for the TodoCLI.
    """

    def setup_method(self):
        """
        Set up a temporary file for each test to ensure isolation.
        """
        self.temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.json')
        self.temp_file.close()
        self.cli = TodoCLI(self.temp_file.name)

    def teardown_method(self):
        """
        Clean up the temporary file after each test.
        """
        if os.path.exists(self.temp_file.name):
            os.remove(self.temp_file.name)

    def test_add_task_command_with_description(self):
        """
        Test the add command with both title and description.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["add", "Test Task", "Test Description"])

        output = captured_output.getvalue().strip()
        assert output == "Task added successfully with ID: 1"

    def test_add_task_command_without_description(self):
        """
        Test the add command with only a title.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["add", "Test Task"])

        output = captured_output.getvalue().strip()
        assert output == "Task added successfully with ID: 1"

    def test_add_task_command_with_empty_title_shows_error(self):
        """
        Test the add command with an empty title shows an error.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["add", "", "Test Description"])

        output = captured_output.getvalue().strip()
        assert output == "Error: Title cannot be empty"

    def test_view_tasks_command_with_tasks(self):
        """
        Test the view command when there are tasks.
        """
        self.cli.run(["add", "Task 1", "Description 1"])
        self.cli.run(["add", "Task 2", "Description 2"])

        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["view"])

        output = captured_output.getvalue()
        assert "Task 1" in output
        assert "Task 2" in output
        assert "Description 1" in output
        assert "Description 2" in output

    def test_view_tasks_command_without_tasks(self):
        """
        Test the view command when there are no tasks.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["view"])

        output = captured_output.getvalue().strip()
        assert output == "No tasks found"

    def test_update_task_command(self):
        """
        Test the update command.
        """
        self.cli.run(["add", "Old Title", "Old Description"])

        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["update", "1", "--title", "New Title", "--description", "New Description"])

        output = captured_output.getvalue().strip()
        assert output == "Task 1 updated successfully"

    def test_update_nonexistent_task_shows_error(self):
        """
        Test the update command with a non-existent task shows an error.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["update", "999", "--title", "New Title"])

        output = captured_output.getvalue().strip()
        assert output == "Error: Task with ID 999 not found"

    def test_delete_task_command(self):
        """
        Test the delete command.
        """
        self.cli.run(["add", "Test Task", "Test Description"])

        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["delete", "1"])

        output = captured_output.getvalue().strip()
        assert output == "Task 1 deleted successfully"

    def test_delete_nonexistent_task_shows_error(self):
        """
        Test the delete command with a non-existent task shows an error.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["delete", "999"])

        output = captured_output.getvalue().strip()
        assert output == "Error: Task with ID 999 not found"

    def test_complete_task_command(self):
        """
        Test the complete command.
        """
        self.cli.run(["add", "Test Task", "Test Description"])

        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["complete", "1"])

        output = captured_output.getvalue().strip()
        assert output == "Task 1 marked as complete"

    def test_complete_nonexistent_task_shows_error(self):
        """
        Test the complete command with a non-existent task shows an error.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["complete", "999"])

        output = captured_output.getvalue().strip()
        assert output == "Error: Task with ID 999 not found"

    def test_incomplete_task_command(self):
        """
        Test the incomplete command.
        """
        self.cli.run(["add", "Test Task", "Test Description"])
        self.cli.run(["complete", "1"])  # First mark as complete

        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["incomplete", "1"])

        output = captured_output.getvalue().strip()
        assert output == "Task 1 marked as incomplete"

    def test_incomplete_nonexistent_task_shows_error(self):
        """
        Test the incomplete command with a non-existent task shows an error.
        """
        # Capture the output
        captured_output = io.StringIO()
        with redirect_stdout(captured_output):
            self.cli.run(["incomplete", "999"])

        output = captured_output.getvalue().strip()
        assert output == "Error: Task with ID 999 not found"