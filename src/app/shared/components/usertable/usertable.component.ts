import { Component, Input, OnInit } from '@angular/core';
import { Iuser } from '../../models/user.interface';

@Component({
  selector: 'app-usertable',
  templateUrl: './usertable.component.html',
  styleUrls: ['./usertable.component.scss']
})
export class UsertableComponent implements OnInit {
@Input() userobj !:Iuser

  constructor() { }

  ngOnInit(): void {
  }

}
