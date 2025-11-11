import { Component, Input } from '@angular/core';
import { type TaskInt } from './taskModel';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true }) task!: TaskInt;
}
