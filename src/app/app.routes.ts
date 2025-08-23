import { Routes } from '@angular/router';
import { NotFoundComponent, ProductoListComponent } from './components';
import { ProductoDetailComponent } from './components/producto-detail/producto-detail.component';
import { ProductoFormComponent } from './components/producto-form/producto-form.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'productos',
        pathMatch: 'full'
    },
    {
        path: 'productos',
        component: ProductoListComponent
    },
    {
        path: 'productos/:id',
        component: ProductoDetailComponent
    },
    {
        path: 'productos/form/:id',
        component: ProductoFormComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }

];
