import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

interface Task {
  id: number;
  title: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

@Component({
  selector: 'app-kanban-board',
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.css']
})
export class KanbanBoardComponent implements OnInit {
  taskTitle = '';
  tasks: Task[] = [];
  searchTerm = '';
  statuses = ['To Do', 'In Progress', 'Blocked', 'Completed'];

  ngOnInit() {
    const saved = localStorage.getItem('kanbanTasks');
    this.tasks = saved ? JSON.parse(saved) : [];
  }

  addTask() {
    if (!this.taskTitle.trim()) return;
    const now = new Date().toISOString();
    this.tasks.push({ id: Date.now(), title: this.taskTitle.trim(), status: 'To Do', createdAt: now, updatedAt: now });
    this.taskTitle = '';
    this.save();
  }

  drop(event: CdkDragDrop<Task[]>, status: string) {
    const statusTasks = this.tasks.filter(t => t.status === status);
    const previousStatus = event.previousContainer.id.replace('-list', '');
    const currentStatus = event.container.id.replace('-list', '');
    const previousTasks = this.tasks.filter(t => t.status === previousStatus);

    const draggedItem = previousTasks[event.previousIndex];
    draggedItem.status = currentStatus;
    draggedItem.updatedAt = new Date().toISOString();

    if (previousStatus === currentStatus) {
      moveItemInArray(statusTasks, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(previousTasks, statusTasks, event.previousIndex, event.currentIndex);
    }
    this.save();
  }

  save() {
    localStorage.setItem('kanbanTasks', JSON.stringify(this.tasks));
  }

  getFilteredTasks(status: string): Task[] {
    return this.tasks
      .filter(task => task.status === status && task.title.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }
}
