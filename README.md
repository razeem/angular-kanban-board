# Angular Kanban Board

A Kanban-style task board built with Angular, TailwindCSS, and Angular CDK Drag & Drop.

## Features
- Add, edit, and organize tasks
- Columns: To Do, In Progress, Blocked, Completed
- Drag and drop support
- Tasks stored in localStorage
- TailwindCSS styling + dark mode
- Search/filter tasks

## Setup

```bash
npm install
ng serve
```

## Build

```bash
ng build
```

## JSON Storage Structure
```json
[
  {
    "id": 123456,
    "title": "Example task",
    "status": "To Do"
  }
]
```

## Future Work
- API integration for task storage
- User accounts
- Task due dates & priority
