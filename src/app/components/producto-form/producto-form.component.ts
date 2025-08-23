import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  productoForm: FormGroup;
  titulo: string = '';
  modo: 'crear' | 'editar' = 'crear';
  productoId: number | null = null;
  producto: Producto | null = null;
  cargando = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productoService: ProductoService
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      precio: ['', [Validators.required, Validators.min(0)]],
      imagen: ['', [Validators.required, Validators.pattern('https?://.+')]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      
      if (id && id !== 'nuevo') {
        this.modo = 'editar';
        this.productoId = +id;
        this.cargarProducto(this.productoId);
      } else {
        this.modo = 'crear';
        this.titulo = 'Crear Nuevo Producto';
      }
    });
  }

  private cargarProducto(id: number): void {
    this.cargando = true;
    this.productoService.getProductoById(id).subscribe({
      next: (producto) => {
        this.producto = producto;
        this.titulo = `Editar Producto: ${producto.nombre}`;
        this.productoForm.patchValue({
          nombre: producto.nombre,
          precio: producto.precio,
          imagen: producto.imagen
        });
        this.cargando = false;
      },
      error: (error) => {
        this.error = 'Error al cargar el producto';
        this.cargando = false;
        console.error('Error cargando producto:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      this.cargando = true;
      const productoData: Producto = this.productoForm.value;

      if (this.modo === 'crear') {
        this.crearProducto(productoData);
      } else {
        this.actualizarProducto(productoData);
      }
    }
  }

  private crearProducto(producto: Producto): void {
    this.productoService.crearProducto(producto).subscribe({
      next: (productoCreado) => {
        this.cargando = false;
        console.log('Producto creado exitosamente:', productoCreado);
        this.router.navigate(['/productos']);
      },
      error: (error) => {
        this.cargando = false;
        this.error = 'Error al crear el producto';
        console.error('Error creando producto:', error);
      }
    });
  }

  private actualizarProducto(producto: Producto): void {
    if (this.productoId) {
      this.productoService.actualizarProducto(this.productoId, producto).subscribe({
        next: (productoActualizado) => {
          this.cargando = false;
          console.log('Producto actualizado exitosamente:', productoActualizado);
          this.router.navigate(['/productos']);
        },
        error: (error) => {
          this.cargando = false;
          this.error = 'Error al actualizar el producto';
          console.error('Error actualizando producto:', error);
        }
      });
    }
  }

  onCancelar(): void {
    this.router.navigate(['/productos']);
  }

  get nombreError(): string {
    const control = this.productoForm.get('nombre');
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'El nombre es requerido';
      if (control.errors['minlength']) return 'El nombre debe tener al menos 2 caracteres';
    }
    return '';
  }

  get precioError(): string {
    const control = this.productoForm.get('precio');
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'El precio es requerido';
      if (control.errors['min']) return 'El precio debe ser mayor a 0';
    }
    return '';
  }

  get imagenError(): string {
    const control = this.productoForm.get('imagen');
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'La URL de la imagen es requerida';
      if (control.errors['pattern']) return 'Debe ser una URL válida';
    }
    return '';
  }
}
