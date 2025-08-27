import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [FormsModule,HttpClientModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
