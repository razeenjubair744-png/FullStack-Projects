import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl pb-12">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-aws-text">About GearVault</h1>
        <p className="text-sm text-slate-600">System information and architectural overview.</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Architecture</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4 text-sm text-slate-700">
            <p>
              GearVault is built on a modern, robust tech stack designed for high availability and performance.
            </p>
            <div>
              <h3 className="font-bold text-aws-text mb-1">Frontend</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>React 18 + TypeScript</li>
                <li>Vite Build System</li>
                <li>Tailwind CSS (Cloudscape/AWS Console theme)</li>
                <li>React Router DOM</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-aws-text mb-1">Backend</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Node.js / Express</li>
                <li>PostgreSQL (via pg pool)</li>
                <li>RESTful API Architecture</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Security & Authorization</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-sm text-slate-700 space-y-2">
            <p>
              Write and Delete operations require administrative authorization. You must provide the Admin Password configured in your environment variables (`ADMIN_PASSWORD`) to perform destructive actions.
            </p>
            <div className="bg-slate-50 p-3 border border-aws-border rounded-sm mt-2">
              <code className="text-xs text-aws-text">User Policy: Read-Only</code><br/>
              <code className="text-xs text-aws-text">Admin Policy: Full Access</code>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
