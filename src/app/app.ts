import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { About } from './ui/about/about';
import { Home } from './ui/home/home';
import { Services } from './ui/services/services';
import { Product } from './ui/product/product';
import { Singleview } from './ui/singleview/singleview';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,About,Home,Services,Product,Singleview],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('secondapp');
}
