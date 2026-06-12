import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCategories } from '../api';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import type { Category } from '../types';

const CategoryList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-aws-text">Categories</h1>
          <p className="text-sm text-slate-600">Manage categories to organize your gear inventory.</p>
        </div>
        <Link to="/categories/new">
          <Button variant="primary">Create category</Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between py-3">
          <CardTitle className="text-base">Categories ({categories.length})</CardTitle>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>Refresh</Button>
            <Button variant="secondary" size="sm">Actions</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-4 space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Category Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Total Items</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">No categories found.</TableCell>
                  </TableRow>
                ) : categories.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell className="font-medium">
                      <Link to={`/categories/${cat.id}`} className="text-aws-blue hover:underline font-bold">
                        {cat.name}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-[400px] truncate text-slate-500">
                      {cat.description || '-'}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {cat.item_count || 0}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link to={`/categories/${cat.id}`}>
                        <Button variant="link">View</Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CategoryList;
