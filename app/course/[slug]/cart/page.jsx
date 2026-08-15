import CartClient from './CartClient';
import './cart.css';

export const metadata = {
  title: 'Add Course to Cart | JuniorLabs',
  description:
    'Select child profiles and review JuniorLabs course pricing before checkout.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CartPage({ params }) {
  const resolvedParams = await params;

  return (
    <CartClient
      slug={resolvedParams?.slug || 'logical-thinking'}
    />
  );
}
