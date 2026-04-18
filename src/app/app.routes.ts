import { Routes } from '@angular/router';
import { SearchProductComponent } from './search-product/search-product.component';
import { ProductListComponent } from './product-list/product-list.component';

export const routes: Routes = [
    { path: 'search', component: SearchProductComponent },
    { path: 'products', component: ProductListComponent },
    { path: '', redirectTo: 'search', pathMatch: 'full' }
];
