import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../models/user.interface';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-secondexample',
  templateUrl: './secondexample.component.html',
  styleUrls: ['./secondexample.component.scss']
})
export class SecondexampleComponent implements OnInit {

USER_URL:string=`https://jsonplaceholder.typicode.com/users`;
userArr:Array<Iuser>=[]
user$! :Observable <Array<Iuser>>
  constructor(
    private _httpClient:HttpClient
  ) { 
    this.user$ = this._httpClient.get<Array<Iuser>>(this.USER_URL);
  }


  ngOnInit(): void {
    }
    trackByPostid(index:number,user:Iuser){
      return user.id
    }
  }

