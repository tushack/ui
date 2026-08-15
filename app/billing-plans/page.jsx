import BillingPlansClient from './BillingPlansClient';
import './billing-plans.css';

export const metadata = {
  title: 'Billing & Plans | JuniorLabs',
  description: 'View purchased JuniorLabs courses and download invoices.',
  robots: { index: false, follow: false },
};

export default function BillingPlansPage() {
  return <BillingPlansClient />;
}
