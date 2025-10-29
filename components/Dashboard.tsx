
import React from 'react';
import { User, Role } from '../types';
import SellerDashboard from './SellerDashboard';
import BuyerDashboard from './BuyerDashboard';
import AdminDashboard from './AdminDashboard';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const renderDashboard = () => {
    switch (user.role) {
      case Role.Seller:
        return <SellerDashboard user={user} />;
      case Role.Buyer:
        return <BuyerDashboard user={user} />;
      case Role.Admin:
        return <AdminDashboard user={user} />;
      default:
        return <div className="text-center p-8">Invalid user role.</div>;
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
        <h1 className="text-3xl font-bold text-white">Welcome to your Dashboard, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-300 mt-1">Here's your hub for all things ProjectHub. Role: <span className="font-semibold text-brand-primary">{user.role}</span></p>
      </div>
      {renderDashboard()}
    </div>
  );
};

const DashboardCard: React.FC<{ title: string; children: React.ReactNode, className?: string }> = ({ title, children, className }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 ${className}`}>
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">{title}</h3>
        {children}
    </div>
);


// Mock dashboards for demonstration
const SellerDashboard: React.FC<{ user: User }> = ({ user }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <DashboardCard title="Your Listings" className="lg:col-span-2">
            <p className="text-gray-600 dark:text-gray-400">Manage your projects for sale.</p>
            {/* Seller-specific content here */}
        </DashboardCard>
        <DashboardCard title="Earnings">
            <p className="text-5xl font-extrabold text-green-500">$1,234.56</p>
            <button className="mt-4 w-full bg-brand-primary text-white py-2 rounded-lg font-semibold hover:bg-brand-secondary transition">Withdraw Funds</button>
        </DashboardCard>
        <DashboardCard title="Sales Analytics" className="lg:col-span-3">
            <p className="text-gray-600 dark:text-gray-400">Charts and stats about your sales performance.</p>
        </DashboardCard>
    </div>
);

const BuyerDashboard: React.FC<{ user: User }> = ({ user }) => (
    <DashboardCard title="Your Purchased Projects">
        <p className="text-gray-600 dark:text-gray-400">Access and download your purchased projects.</p>
        {/* Buyer-specific content here */}
    </DashboardCard>
);

const AdminDashboard: React.FC<{ user: User }> = ({ user }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard title="Total Users">
            <p className="text-4xl font-bold">1,402</p>
        </DashboardCard>
        <DashboardCard title="Total Sales">
             <p className="text-4xl font-bold text-green-500">$54,120</p>
        </DashboardCard>
        <DashboardCard title="Pending Approvals">
            <p className="text-4xl font-bold text-yellow-500">12</p>
        </DashboardCard>
         <DashboardCard title="Commission Earned">
            <p className="text-4xl font-bold text-indigo-500">$5,412</p>
        </DashboardCard>
        <DashboardCard title="Platform Analytics" className="md:col-span-2 lg:col-span-4">
             <p className="text-gray-600 dark:text-gray-400">Overall platform performance charts.</p>
        </DashboardCard>
    </div>
);

export default Dashboard;
