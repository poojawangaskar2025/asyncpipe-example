import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post.interface';
import { observable, Observable } from 'rxjs';

@Component({
  selector: 'app-asyncpipe',
  templateUrl: './asyncpipe.component.html',
  styleUrls: ['./asyncpipe.component.scss']
})
export class AsyncpipeComponent implements OnInit {
POST_URL:string=`https://jsonplaceholder.typicode.com/posts`;
postArr:Array<Ipost>=[]
post$! :Observable <Array<Ipost>>
  constructor(
    private _httpClient:HttpClient
  ) { 
    this.post$ = this._httpClient.get<Array<Ipost>>(this.POST_URL);
  }


  ngOnInit(): void {
    // this._httpClient.get<Array<Ipost>>(this.POST_URL)
    // .subscribe(res =>{
    //   console.log(res);
    //   this.postArr = res;
   // })

    }
    trackByPostid(index:number,post:Ipost){
      return post.id
    }
  }


