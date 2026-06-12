export interface Category {
  id: string;
  name: string;
  description: string;
  image_url: string;
  item_count?: string | number;
  items?: Item[];
}

export interface Item {
  id: string;
  name: string;
  description: string;
  price: string | number;
  stock: number;
  brand: string;
  sku: string;
  image_url: string;
  category_id: string | null;
  category_name?: string;
}
