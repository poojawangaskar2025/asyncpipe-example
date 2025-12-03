import { Component, Input, OnInit } from '@angular/core';
import { Iphoto } from '../shared/models/photo.interface';

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  styleUrls: ['./photo.component.scss']
})
export class PhotoComponent implements OnInit {
@Input() photoobj !:Iphoto

  constructor() { }

  ngOnInit(): void {
  }

}
