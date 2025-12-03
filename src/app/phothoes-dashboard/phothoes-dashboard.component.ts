import { Component, OnInit } from '@angular/core';
import { Iphoto } from '../shared/models/photo.interface';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-phothoes-dashboard',
  templateUrl: './phothoes-dashboard.component.html',
  styleUrls: ['./phothoes-dashboard.component.scss']
})
export class PhothoesDashboardComponent implements OnInit {

PHOTO_URL:string=`https://jsonplaceholder.typicode.com/photos`;
photoArr:Array<Iphoto>=[]
photo$! :Observable <Array<Iphoto>>
  constructor(
    private _httpClient:HttpClient
  ) { 
    this.photo$= this._httpClient.get<Array<Iphoto>>(this.PHOTO_URL);
  }


  ngOnInit(): void {
    }
    trackByPostid(index:number,photo:Iphoto){
      return photo.id
    }
  }


