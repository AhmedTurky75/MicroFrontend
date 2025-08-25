import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { testoneComponent } from './testone/testone.component';
import { testtwoComponent } from './testtwo/testtwo.component';


@NgModule({
  declarations: [testoneComponent , testtwoComponent],
  imports: [
    CommonModule,
    testoneComponent,
    testtwoComponent
  ]
})
export class TestsmoduleModule { }
