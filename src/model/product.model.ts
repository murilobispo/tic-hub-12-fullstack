import type { Image } from './image.model'
export class Product {
  constructor(
    public id: string,
    public name: string,
    public description: string,
    public price: number,
    public discount: number,
        public images: Image[] = [],
  ) {}
  getPrice() {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(this.price)
  }
}
