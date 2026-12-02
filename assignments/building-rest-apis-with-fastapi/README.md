# 📘 Assignment: Building REST APIs with FastAPI

## 🎯 Objective

Build a small REST API with FastAPI and practice defining endpoints, validating input, and testing HTTP responses.

## 📝 Tasks

### 🛠️ Create a task management API

#### Description

Implement a REST API that lets users create, list, and retrieve tasks.

#### Requirements

The completed program must:

- Define `POST /tasks`, `GET /tasks`, and `GET /tasks/{task_id}` endpoints.
- Validate that each task has a non-empty title.
- Return `404` when a requested task does not exist.
- Include automated tests for successful requests and invalid input.

### 🛠️ Add filtering and documentation

#### Description

Extend the API so users can filter tasks and understand its request and response formats.

#### Requirements

The completed program must:

- Support filtering tasks by completion status.
- Return JSON responses with consistent field names.
- Expose the endpoint documentation through FastAPI's generated OpenAPI page.
