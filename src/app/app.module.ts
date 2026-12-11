import { BrowserModule } from '@angular/platform-browser';
import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- NgModel lives here

import { AppComponent } from './app.component';
import { ProductComponent } from './product/product.component';
import { ProjectComponent } from './project/project.component';
import { LocalStorageService } from './localStorageService';
import { KeywordService } from './keyword.service';
import { AppRoutingModule } from './app-routing.module';
import { ListComponent } from './list/list.component';
import { TotalsComponent } from './totals/totals.component';
import { CellsComponent } from './cells/cells.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    ProjectComponent,
    ListComponent,
    TotalsComponent,
    CellsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent],
  providers: [provideZoneChangeDetection(), LocalStorageService, KeywordService]
})
export class AppModule { }
