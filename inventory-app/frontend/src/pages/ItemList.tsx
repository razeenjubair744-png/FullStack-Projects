import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchItems } from '../api';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import type { Item } from '../types';

const ItemList: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-aws-text">Inventory Items</h1>
          <p className="text-sm text-slate-600">Manage your complete gear inventory, pricing, and stock levels.</p>
        </div>
        <Link to="/items/new">
          <Button variant="primary">Create item</Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between py-3">
          <CardTitle className="text-base">Items ({items.length})</CardTitle>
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
                  <TableHead className="w-[300px]">Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">No items found.</TableCell>
                  </TableRow>
                ) : items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      <Link to={`/items/${item.id}`} className="text-aws-blue hover:underline font-bold">
                        {item.name}
                      </Link>
                    </TableCell>
                    <TableCell>{item.category_name || '-'}</TableCell>
                    <TableCell>{item.brand || '-'}</TableCell>
                    <TableCell className="font-mono">${item.price}</TableCell>
                    <TableCell>
                      <Badge variant={item.stock > 0 ? 'success' : 'destructive'}>
                        {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link to={`/items/${item.id}`}>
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

export default ItemList;
