import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  constructor() { }

  getProductos(): Observable<Producto[]> {
    const productos: Producto[] = [
      {
        id: 1,
        nombre: 'Laptop Gaming Pro',
        precio: 1299.99,
        imagenUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        nombre: 'Smartphone Galaxy S23',
        precio: 899.99,
        imagenUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        nombre: 'Auriculares Bluetooth Premium',
        precio: 199.99,
        imagenUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
      },
      {
        id: 4,
        nombre: 'Tablet iPad Air',
        precio: 599.99,
        imagenUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop'
      },
      {
        id: 5,
        nombre: 'Cámara DSLR Canon',
        precio: 799.99,
        imagenUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop'
      },
      {
        id: 6,
        nombre: 'Reloj Inteligente Apple Watch',
        precio: 399.99,
        imagenUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'
      },
      {
        id: 7,
        nombre: 'Monitor UltraWide LG',
        precio: 499.99,
        imagenUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
      },
    ];

    return of(productos);
  }
}
