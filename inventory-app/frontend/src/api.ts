import type { Category, Item } from './types';

const API_BASE_URL = '/api';

export const fetchCategories = async (): Promise<Category[]> => {
  const res = await fetch(`${API_BASE_URL}/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
};

export const fetchCategory = async (id: string): Promise<Category> => {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`);
  if (!res.ok) throw new Error('Category not found');
  return res.json();
};

export const createCategory = async (data: Partial<Category>): Promise<Category> => {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const updateCategory = async (id: string, data: Partial<Category>): Promise<Category> => {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const deleteCategory = async (id: string, admin_password: string): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ admin_password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const fetchItems = async (): Promise<Item[]> => {
  const res = await fetch(`${API_BASE_URL}/items`);
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
};

export const fetchItem = async (id: string): Promise<Item> => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`);
  if (!res.ok) throw new Error('Item not found');
  return res.json();
};

export const createItem = async (data: Partial<Item>): Promise<Item> => {
  const res = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const updateItem = async (id: string, data: Partial<Item>): Promise<Item> => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const deleteItem = async (id: string, admin_password: string): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ admin_password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};
