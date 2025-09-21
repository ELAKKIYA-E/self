import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddComponentComponent } from './component/add-component/add-component.component';
import { ViewAllComponentComponent } from './component/view-all-component/view-all-component.component';
import { ViewByIdComponentComponent } from './component/view-by-id-component/view-by-id-component.component';
import {HttpClientModule} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FilterPipePipe } from './pipes/filter-pipe.pipe';
@NgModule({
  declarations: [
    AppComponent,
    AddComponentComponent,
    ViewAllComponentComponent,
    ViewByIdComponentComponent,
    FilterPipePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
