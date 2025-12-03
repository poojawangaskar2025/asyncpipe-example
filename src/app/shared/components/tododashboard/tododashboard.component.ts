import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo.interface';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tododashboard',
  templateUrl: './tododashboard.component.html',
  styleUrls: ['./tododashboard.component.scss']
})
export class TododashboardComponent implements OnInit {
TODO_URL:string=`https://jsonplaceholder.typicode.com/todos`;
todoArr:Array<Itodo>=[]
  todo$!: Observable<Array<Itodo>>;
  constructor(
    private _httpClient:HttpClient
  ) { 
    this.todo$ = this._httpClient.get<Array<Itodo>>(this.TODO_URL);
  }


  ngOnInit(): void {
    }
    trackByPostid(index:number,todo:Itodo){
      return todo.id
    }
  }


