import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo.interface';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {
@Input() todoobj !:Itodo

  constructor() { }

  ngOnInit(): void {
  }

}
