import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchCategory, deleteCategory } from '../api';
import { toast } from 'sonner';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import type { Category } from '../types';

const CategoryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  useEffect(() => {
    if (!id) return;
    fetchCategory(id)
      .then(setCategory)
      .catch((e) => {
        toast.error(e.message);
        navigate('/categories');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDeleteConfirm = async () => {
    if (!adminPassword) return toast.error('Admin password is required');
    if (!id) return;
    try {
      await deleteCategory(id, adminPassword);
      toast.success('Category deleted successfully');
      navigate('/categories');
    } catch (e: any) {
      toast.error(e.message || 'Failed to delete category');
    }
  };

  if (loading || !category) {
    return <div className="p-4"><Skeleton className="h-64 w-full" /></div>;
  }

  return (
    <div className="max-w-full pb-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <nav className="text-sm text-slate-500 mb-2">
            <Link to="/categories" className="hover:underline">Categories</Link> &gt; {category.name}
          </nav>
          <h1 className="text-2xl font-bold text-aws-text">{category.name}</h1>
        </div>
        <div className="flex gap-3">
          <Link to={`/categories/${id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
          <Button variant="secondary" onClick={() => setShowDeleteModal(true)}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Category Overview</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Name</dt>
                <dd className="text-sm text-aws-text">{category.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Description</dt>
                <dd className="text-sm text-aws-text">{category.description || '-'}</dd>
              </div>
            </div>
            <div>
              {category.image_url ? (
                <div>
                  <dt className="text-xs font-bold text-slate-500 uppercase mb-1">Image</dt>
                  <img src={category.image_url} alt={category.name} className="w-48 h-32 object-cover rounded border border-slate-300" />
                </div>
              ) : (
                <div className="text-sm text-slate-500">No image provided</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Items in Category ({category.items?.length || 0})</CardTitle>
            <Link to="/items/new">
              <Button variant="secondary" size="sm">Create item</Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!category.items || category.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">No items found.</TableCell>
                  </TableRow>
                ) : category.items.map(item => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Link to={`/items/${item.id}`} className="text-aws-blue hover:underline font-bold">
                        {item.name}
                      </Link>
                    </TableCell>
                    <TableCell>{item.brand || '-'}</TableCell>
                    <TableCell>${item.price}</TableCell>
                    <TableCell>
                      <Badge variant={item.stock > 0 ? 'success' : 'destructive'}>
                        {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4">
          <div className="bg-white border border-slate-300 rounded-sm shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-aws-border bg-slate-50">
              <h3 className="text-lg font-bold text-aws-text">Delete Category</h3>
            </div>
            <div className="p-4 space-y-4">
              <p className="text-sm text-slate-700">Are you sure you want to delete <strong>{category.name}</strong>? Items within might become uncategorized.</p>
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

export default CategoryDetail;
