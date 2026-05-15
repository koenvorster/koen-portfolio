import React from 'react';

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-secondary border border-text-muted/10 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <p className="text-text-muted">Manage your portfolio projects.</p>
        </div>
        <div className="p-6 bg-secondary border border-text-muted/10 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Messages</h2>
          <p className="text-text-muted">View contact form submissions.</p>
        </div>
        <div className="p-6 bg-secondary border border-text-muted/10 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Settings</h2>
          <p className="text-text-muted">Update site-wide configuration.</p>
        </div>
      </div>
    </div>
  );
}
