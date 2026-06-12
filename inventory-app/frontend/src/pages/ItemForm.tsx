import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchItem, createItem, updateItem, fetchCategories } from '../api';
import { toast } from 'sonner';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import type { Category } from '../types';

const ItemForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', stock: '', brand: '', sku: '', image_url: '', category_id: '', admin_password: ''
  });

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);

    if (isEdit && id) {
      fetchItem(id).then(data => {
        setFormData({
          name: data.name || '',
          description: data.description || '',
          price: data.price ? String(data.price) : '',
          stock: data.stock ? String(data.stock) : '',
          brand: data.brand || '',
          sku: data.sku || '',
          image_url: data.image_url || '',
          category_id: data.category_id || '',
          admin_password: ''
        });
      }).catch(e => {
        toast.error(e.message);
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const dataToSubmit: Record<string, any> = { ...formData };
    if (!dataToSubmit.category_id) dataToSubmit.category_id = null;

    try {
      if (isEdit && id) {
        if (!formData.admin_password) return toast.error('Admin password required for update.');
        await updateItem(id, dataToSubmit);
        toast.success('Item updated successfully');
        navigate(`/items/${id}`);
      } else {
        const res = await createItem(dataToSubmit);
        toast.success('Item created successfully');
        navigate(`/items/${res.id}`);
      }
    } catch (err: any) {
      toast.error(err.message || 'An error occurred');
    }
  };

  if (loading) {
    return <div className="p-4"><Skeleton className="h-64 w-full" /></div>;
  }

  return (
    <div className="max-w-4xl pb-12">
      <nav className="text-sm text-slate-500 mb-2">
        <Link to="/items" className="hover:underline text-aws-blue">Items</Link> &gt; {isEdit ? 'Edit Item' : 'Create item'}
      </nav>
      <h1 className="text-2xl font-bold text-aws-text mb-6">{isEdit ? 'Edit item' : 'Create item'}</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Basic details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input label="Item Name" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div>
                <Input label="Brand - optional" name="brand" value={formData.brand} onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-aws-text block mb-1">Category - optional</label>
                <select 
                  name="category_id" 
                  className="flex h-8 w-full rounded-sm border border-slate-400 bg-white px-3 py-1 text-sm focus:outline-none focus:border-aws-blue focus:ring-1 focus:ring-aws-blue transition-colors shadow-sm"
                  value={formData.category_id} 
                  onChange={handleChange}
                >
                  <option value="">Select a category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <Input label="SKU - optional" name="sku" value={formData.sku} onChange={handleChange} />
              </div>
            </div>
            
            <div>
              <Textarea label="Description - optional" name="description" value={formData.description} onChange={handleChange} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pricing and stock</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input label="Price ($)" type="number" step="0.01" min="0" name="price" value={formData.price} onChange={handleChange} required />
              </div>
              <div>
                <Input label="Stock available" type="number" min="0" name="stock" value={formData.stock} onChange={handleChange} required />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Media</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <Input label="Image URL - optional" type="url" name="image_url" value={formData.image_url} onChange={handleChange} placeholder="https://" />
          </CardContent>
        </Card>

        {isEdit && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base text-red-600">Authorization</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="max-w-md">
                <Input label="Admin Password" type="password" name="admin_password" value={formData.admin_password} onChange={handleChange} required />
                <p className="text-xs text-slate-500 mt-1">Required to save modifications to this item.</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" variant="primary">{isEdit ? 'Save changes' : 'Create item'}</Button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;
