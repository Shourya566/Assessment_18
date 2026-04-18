import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'assets/db.json';
  private productsSubject = new BehaviorSubject<Product[]>([]);
  private loaded = false;

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    if (!this.loaded) {
      this.loaded = true;
      this.http.get<Product[]>(this.url).subscribe(data => {
        this.productsSubject.next(data);
      });
    }
    return this.productsSubject.asObservable();
  }

  deleteProduct(pid: number): void {
    const currentProducts = this.productsSubject.value;
    this.productsSubject.next(currentProducts.filter(p => p.pid !== pid));
  }
}