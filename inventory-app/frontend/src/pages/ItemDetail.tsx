import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchItem, deleteItem } from '../api';
import { toast } from 'sonner';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import type { Item } from '../types';

const ItemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  useEffect(() => {
    if (!id) return;
    fetchItem(id)
      .then(setItem)
      .catch((e) => {
        toast.error(e.message);
        navigate('/items');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDeleteConfirm = async () => {
    if (!adminPassword) return toast.error('Admin password is required');
    if (!id) return;
    try {
      await deleteItem(id, adminPassword);
      toast.success('Item deleted successfully');
      navigate('/items');
    } catch (e: any) {
      toast.error(e.message || 'Failed to delete item');
    }
  };

  if (loading || !item) {
    return <div className="p-4"><Skeleton className="h-64 w-full" /></div>;
  }

  return (
    <div className="max-w-full pb-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <nav className="text-sm text-slate-500 mb-2">
            <Link to="/items" className="hover:underline text-aws-blue">Items</Link> &gt; {item.name}
          </nav>
          <h1 className="text-2xl font-bold text-aws-text">{item.name}</h1>
        </div>
        <div className="flex gap-3">
          <Link to={`/items/${id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
          <Button variant="secondary" onClick={() => setShowDeleteModal(true)}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Item details</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Name</dt>
              <dd className="text-sm text-aws-text">{item.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Brand</dt>
              <dd className="text-sm text-aws-text">{item.brand || '-'}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">SKU</dt>
              <dd className="text-sm font-mono text-aws-text">{item.sku || '-'}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Category</dt>
              <dd className="text-sm text-aws-text">
                {item.category_id ? (
                  <Link to={`/categories/${item.category_id}`} className="text-aws-blue hover:underline">
                    {item.category_name}
                  </Link>
                ) : '-'}
              </dd>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pricing & Stock</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Price</dt>
              <dd className="text-lg font-bold text-aws-text">${item.price}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Stock Level</dt>
              <dd className="text-sm">
                <Badge variant={item.stock > 0 ? 'success' : 'destructive'}>
                  {item.stock > 0 ? `${item.stock} available` : 'Out of stock'}
                </Badge>
              </dd>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Description</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
            {item.description || 'No description provided.'}
          </p>
        </CardContent>
      </Card>
      
      {item.image_url && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Media</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <img src={item.image_url} alt={item.name} className="w-64 h-auto border border-slate-300 rounded-sm" />
          </CardContent>
        </Card>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4">
          <div className="bg-white border border-slate-300 rounded-sm shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-aws-border bg-slate-50">
              <h3 className="text-lg font-bold text-aws-text">Delete Item</h3>
            </div>
            <div className="p-4 space-y-4">
              <p className="text-sm text-slate-700">Are you sure you want to delete <strong>{item.name}</strong>? This action cannot be undone.</p>
              <Input 
                type="password" 
                label="Admin Password"
                value={adminPassword} 
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter password to confirm"
                autoFocus
              />
            </div>
            <div className="p-4 border-t border-aws-border bg-slate-50 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetail;
