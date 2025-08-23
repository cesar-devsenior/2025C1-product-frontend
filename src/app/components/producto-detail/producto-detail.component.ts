import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-producto-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './producto-detail.component.html',
  styleUrls: ['./producto-detail.component.css']
})
export class ProductoDetailComponent implements OnInit {
  producto$!: Observable<Producto>;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.producto$ = this.route.params.pipe(
      switchMap(params => {
        const id = +params['id'];
        return this.productoService.getProductoById(id);
      })
    );
  }

  borrarProducto(id: number) {
    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.router.navigateByUrl("/productos");
      },
      error: (error) => {
        console.error(error);
        alert("Error al guardar: "+error);
      }
    })
  }
}
