import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductService {
  // Signals de Datos
  public products = signal<any[]>([]);
  public cart = signal<any[]>([]);
  
  // Signals de Estado
  public isLoading = signal<boolean>(false);

  // Signal computado (se calcula solo basado en el carrito)
  public cartCount = computed(() => this.cart().length);
  public total = computed(() => this.cart().reduce((acc, p) => acc + p.price, 0));

  async getProducts() {
    this.isLoading.set(true);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      this.products.set(data);
    } catch (error) {
      console.error("Error cargando productos", error);
    } finally {
      this.isLoading.set(false);
    }
  }

  addToCart(product: any) {
    this.cart.update(currentCart => [...currentCart, product]);
  }

  clearCart() {
    this.cart.set([]);
  }
}