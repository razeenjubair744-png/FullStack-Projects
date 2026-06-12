import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchCategory, createCategory, updateCategory } from '../api';
import { toast } from 'sonner';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';

const CategoryForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({ name: '', description: '', image_url: '', admin_password: '' });
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit && id) {
      fetchCategory(id).then(data => {
        setFormData({
          name: data.name || '',
          description: data.description || '',
          image_url: data.image_url || '',
          admin_password: ''
        });
      }).catch(e => {
        toast.error(e.message);
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit && id) {
        if (!formData.admin_password) return toast.error('Admin password required for update.');
        await updateCategory(id, formData);
        toast.success('Category updated successfully');
        navigate(`/categories/${id}`);
      } else {
        const res = await createCategory(formData);
        toast.success('Category created successfully');
        navigate(`/categories/${res.id}`);
      }
    } catch (err: any) {
      toast.error(err.message || 'An error occurred');
    }
  };

  if (loading) {
    return <div className="p-4"><Skeleton className="h-64 w-full" /></div>;
  }

  return (
    <div className="max-w-3xl pb-12">
      <nav className="text-sm text-slate-500 mb-2">
        <Link to="/categories" className="hover:underline text-aws-blue">Categories</Link> &gt; {isEdit ? 'Edit Category' : 'Create category'}
      </nav>
      <h1 className="text-2xl font-bold text-aws-text mb-6">{isEdit ? 'Edit category' : 'Create category'}</h1>
      
      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Category settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="max-w-md">
              <Input 
                label="Name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="e.g. Amplifiers"
              />
              <p className="text-xs text-slate-500 mt-1">Provide a unique name for this category.</p>
            </div>

            <div className="max-w-full">
              <Textarea 
                label="Description - optional" 
                name="description" 
                value={formData.description} 
                onChange={handleChange} 
              />
            </div>

            <div className="max-w-xl">
              <Input 
                label="Image URL - optional" 
                type="url" 
                name="image_url" 
                value={formData.image_url} 
                onChange={handleChange} 
                placeholder="https://"
              />
            </div>
            
            {isEdit && (
              <div className="max-w-md pt-4 border-t border-aws-border">
                <Input 
                  label="Admin Password" 
                  type="password" 
                  name="admin_password" 
                  value={formData.admin_password} 
                  onChange={handleChange} 
                  required 
                />
                <p className="text-xs text-slate-500 mt-1">Authorization required to save changes.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" variant="primary">{isEdit ? 'Save changes' : 'Create category'}</Button>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;
