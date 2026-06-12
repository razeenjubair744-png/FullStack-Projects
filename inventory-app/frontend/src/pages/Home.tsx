import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const Home: React.FC = () => {
  return (
    <div className="max-w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-aws-text">GearVault Dashboard</h1>
        <p className="text-sm text-slate-600">Overview of your inventory infrastructure and resources.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Getting Started</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <p className="text-sm text-slate-700">
              Welcome to the GearVault Management Console. From here you can provision new categories and manage your inventory items.
            </p>
            <div className="flex gap-3">
              <Link to="/items">
                <Button variant="primary">View Inventory</Button>
              </Link>
              <Link to="/categories/new">
                <Button variant="secondary">Create Category</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Health</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-bold text-emerald-700">Database Connection Active</span>
            </div>
            <p className="text-xs text-slate-500">PostgreSQL backend is healthy and responding to queries.</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Recent Documentation</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-aws-blue hover:underline font-medium">How to manage Categories</Link>
                <p className="text-xs text-slate-500 mt-0.5">Learn how to organize your inventory efficiently.</p>
              </li>
              <li className="pt-2">
                <Link to="/about" className="text-aws-blue hover:underline font-medium">Stock levels and Pricing</Link>
                <p className="text-xs text-slate-500 mt-0.5">Understanding the data required when provisioning new gear.</p>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
