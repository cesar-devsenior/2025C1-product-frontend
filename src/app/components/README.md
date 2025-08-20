# Componentes de Productos

## Estructura de Archivos

Cada componente ahora tiene sus archivos separados para mejor organización y mantenibilidad:

### ProductoCardComponent
- `producto-card.component.ts` - Lógica del componente
- `producto-card.component.html` - Plantilla HTML
- `producto-card.component.css` - Estilos CSS

### ProductoListComponent
- `producto-list.component.ts` - Lógica del componente
- `producto-list.component.html` - Plantilla HTML
- `producto-list.component.css` - Estilos CSS

## ProductoListComponent

Componente principal que muestra una lista de productos utilizando el `ProductoService`.

### Características:
- Inyecta `ProductoService` para obtener los datos
- Maneja estados de carga, error y lista vacía
- Utiliza el nuevo flujo de control `@for` y `@if` de Angular 17+
- Diseño responsive con grid CSS
- Incluye spinner de carga y manejo de errores

### Uso:
```html
<app-producto-list></app-producto-list>
```

## ProductoCardComponent

Subcomponente que renderiza un producto individual.

### Características:
- Recibe un objeto `Producto` como `@Input()`
- Muestra imagen, nombre, precio y botón de acción
- Efectos hover y transiciones suaves
- Diseño de tarjeta moderna y atractivo

### Uso:
```html
<app-producto-card [producto]="miProducto"></app-producto-card>
```

## Estructura de Datos

Los componentes utilizan la interfaz `Producto`:

```typescript
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagenUrl: string;
}
```

## Rutas Configuradas

- `/` - Lista de productos (página principal)
- `/productos` - Lista de productos

## Dependencias

- `CommonModule` - Para directivas como `@if` y `@for`
- `ProductoService` - Para obtener datos de productos
- `RouterOutlet` - Para navegación entre rutas

## Flujo de Control Moderno

Los componentes utilizan el nuevo flujo de control de Angular 17+:

### @if - Renderizado condicional
```html
@if (loading) {
  <div class="loading">Cargando...</div>
}
```

### @for - Iteración sobre colecciones
```html
@for (producto of productos; track producto.id) {
  <app-producto-card [producto]="producto"></app-producto-card>
}
```

## Ventajas de la Separación de Archivos

1. **Mejor organización**: Cada aspecto del componente tiene su propio archivo
2. **Facilita el mantenimiento**: Los estilos y plantillas se pueden editar independientemente
3. **Mejor legibilidad**: Archivos más pequeños y enfocados
4. **Reutilización**: Los estilos CSS se pueden reutilizar más fácilmente
5. **Colaboración en equipo**: Diferentes desarrolladores pueden trabajar en diferentes archivos
6. **Herramientas de desarrollo**: Mejor soporte para herramientas de edición y linting
7. **Flujo de control moderno**: Uso de `@if` y `@for` en lugar de directivas deprecadas
