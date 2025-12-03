import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClientModule}from'@angular/common/http'
import { AppComponent } from './app.component';
import { AsyncpipeComponent } from './shared/components/asyncpipe/asyncpipe.component';
import { CardComponent } from './card/card.component';
import { SecondexampleComponent } from './shared/components/secondexample/secondexample.component';
import { UsertableComponent } from './shared/components/usertable/usertable.component';
import { TododashboardComponent } from './shared/components/tododashboard/tododashboard.component';
import { TodosComponent } from './shared/components/todos/todos.component';
import { PhothoesDashboardComponent } from './phothoes-dashboard/phothoes-dashboard.component';
import { PhotoComponent } from './photo/photo.component';

@NgModule({
  declarations: [
    AppComponent,
    AsyncpipeComponent,
  CardComponent,
  SecondexampleComponent,
  UsertableComponent,
  TododashboardComponent,
  TodosComponent,
  PhothoesDashboardComponent,
  PhotoComponent
  
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
