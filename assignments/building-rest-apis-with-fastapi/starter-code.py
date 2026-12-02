"""Starter outline for the FastAPI task-management assignment."""


def create_task(title: str) -> dict:
    """Create and return a validated task record."""
    raise NotImplementedError("Implement task creation and title validation.")


def list_tasks(completed: bool | None = None) -> list[dict]:
    """Return all tasks, optionally filtered by completion status."""
    raise NotImplementedError("Implement task listing and optional filtering.")
