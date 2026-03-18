import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { Product } from './product/product';
import { Contact } from './contact/contact';


export const routes: Routes = [
    {path:'',component:Home},
    {path:'courses',component:Courses},
    {path:'product',component:Product},
    {path:'contact',component:Contact}
];
