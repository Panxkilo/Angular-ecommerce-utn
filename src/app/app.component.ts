import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <header style="background: #232f3e; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 10px rgba(0,0,0,0.2);">
      <h1 style="margin: 0; font-size: 1.5rem;">🚀 UTN Store</h1>
      <div style="background: #febd69; color: #131921; padding: 5px 15px; border-radius: 20px; font-weight: bold;">
        🛒 Carrito: {{ productService.cartCount() }} items ({{ productService.total() | currency }})
      </div>
    </header>

    <main style="max-width: 1200px; margin: 0 auto; padding: 2rem;">
      
      <div style="display: flex; gap: 10px; margin-bottom: 2.5rem; justify-content: center; flex-wrap: wrap;">
        <button (click)="setCategory('all')" 
                [style.background]="selectedCategory() === 'all' ? '#febd69' : '#fff'" 
                style="padding: 8px 20px; border-radius: 20px; border: 1px solid #232f3e; cursor: pointer; font-weight: 500;">
          Todos
        </button>
        <button (click)="setCategory(CAT_ELECTRONICS)" 
                [style.background]="selectedCategory() === CAT_ELECTRONICS ? '#febd69' : '#fff'" 
                style="padding: 8px 20px; border-radius: 20px; border: 1px solid #232f3e; cursor: pointer; font-weight: 500;">
          Electrónica
        </button>
        <button (click)="setCategory(CAT_JEWELERY)" 
                [style.background]="selectedCategory() === CAT_JEWELERY ? '#febd69' : '#fff'" 
                style="padding: 8px 20px; border-radius: 20px; border: 1px solid #232f3e; cursor: pointer; font-weight: 500;">
          Joyas
        </button>
        <button (click)="setCategory(CAT_MENS)" 
                [style.background]="selectedCategory() === CAT_MENS ? '#febd69' : '#fff'" 
                style="padding: 8px 20px; border-radius: 20px; border: 1px solid #232f3e; cursor: pointer; font-weight: 500;">
          Hombre
        </button>
      </div>

      @if (productService.isLoading()) {
        <div style="text-align: center; font-size: 1.5rem; margin-top: 5rem; color: #666;">Cargando catálogo...</div>
      } @else {
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 2rem;">
          
          @for (item of filteredProducts(); track item.id) {
            <div class="card" style="background: white; border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; display: flex; flex-direction: column; transition: transform 0.2s; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
              <img [src]="item.image" style="height: 150px; width: 100%; object-fit: contain; margin-bottom: 1rem;">
              
              <h3 style="font-size: 0.9rem; line-height: 1.35rem; height: 2.7rem; margin: 0 0 0.5rem 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; text-overflow: ellipsis; word-break: break-word;">
                {{ item.title }}
              </h3>

              <p style="color: #007185; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; margin-bottom: 0.5rem;">
                {{ item.category }}
              </p>

              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 1rem;">
                <span style="font-size: 1.3rem; font-weight: bold; color: #111;">{{ item.price | currency }}</span>
                <button (click)="productService.addToCart(item)" 
                        style="background: #ffd814; border: 1px solid #fcd200; padding: 8px 15px; border-radius: 20px; cursor: pointer; font-weight: 500; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                  Añadir
                </button>
              </div>
            </div>
          } @empty {
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
              No se encontraron productos en esta categoría.
            </div>
          }
        </div>
      }
    </main>

  <footer style="background: #131921; color: white; padding: 3rem 2rem; margin-top: 4rem; border-top: 5px solid #febd69;">
    <div style="max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: left;">
      
      <div>
        <h4 style="color: #febd69; margin-bottom: 1rem;">Desarrollador</h4>
        <p style="margin: 0; font-size: 1.1rem; font-weight: bold;">[Ignacio Agustin Dangelo]</p>
        <p style="margin: 5px 0; color: #ccc; font-size: 0.9rem;">Estudiante de Programación - UTN</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 8px;">
  <a href="https://www.linkedin.com/in/ignacio-agustín-dangelo" target="_blank" style="color: white; text-decoration: none; font-size: 0.9rem;">
    🔗 LinkedIn
  </a>
  <a href="https://github.com/Panxkilo" target="_blank" style="color: white; text-decoration: none; font-size: 0.9rem;">
    💻 GitHub
  </a></div>

      <div style="text-align: right;">
        <h4 style="color: #febd69; margin-bottom: 1rem;">Tecnologías</h4>
        <p style="margin: 0; font-size: 0.9rem;">Angular 19 + Signals</p>
        <p style="margin: 5px 0; font-size: 0.9rem;">Zoneless Architecture</p>
        <p style="margin: 0; font-size: 0.9rem;">TypeScript & Java POO</p>
      </div>

    </div>

    <div style="text-align: center; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #3a4553; color: #888; font-size: 0.8rem;">
      © 2026 UTN Store - Proyecto para Portafolio Profesional
    </div>
  </footer>
  `
})
export class AppComponent implements OnInit {
  public productService = inject(ProductService);

  // Definimos las constantes aquí para evitar errores de comillas en el HTML
  public CAT_ELECTRONICS = 'electronics';
  public CAT_JEWELERY = 'jewelery';
  public CAT_MENS = "men's clothing";

  public selectedCategory = signal<string>('all');

  public filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    const items = this.productService.products();
    if (cat === 'all') return items;
    return items.filter(p => p.category === cat);
  });

  ngOnInit() {
    this.productService.getProducts();
  }

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }
}