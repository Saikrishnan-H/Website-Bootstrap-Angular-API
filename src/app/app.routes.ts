import { Routes } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { About } from './ui/about/about';
import { Home } from './ui/home/home';
import { Services } from './ui/services/services';
import { Product } from './ui/product/product';
import { Singleview } from './ui/singleview/singleview';

export const routes: Routes = [{path:'',component:Home},
    {path:'navbar',component:Navbar},
    {path:'about',component:About},
    {path:'home',component:Home},
    {path:'services',component:Services},
    {path:'home',component:Home},
    {path:'product',component:Product},
    {path:'singleview-list/:titleid',component:Singleview}];
