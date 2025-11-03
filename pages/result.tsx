import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import Stripe from 'stripe';
import { Layout } from '../components/layout/Layout';
import { getEnv } from '../utils/env';

type ResultProps = {
  readonly sessionId: string | null;
  readonly paymentStatus: string | null;
};

export default function Result({ sessionId, paymentStatus }: ResultProps) {
  const success = paymentStatus === 'paid' || paymentStatus === 'succeeded';
  return (
    <Layout>
      <div className="mt-8 max-w-xl w-full text-center">
        <h2 className="text-2xl font-bold mb-4">{success ? 'Оплата прошла успешно' : 'Статус оплаты'}</h2>
        {sessionId ? (
          <p className="text-gray-700 mb-2">ID сессии: {sessionId}</p>
        ) : (
          <p className="text-gray-700 mb-2">ID сессии не найден</p>
        )}
        {paymentStatus && (
          <p className="text-gray-700 mb-6">Статус: {paymentStatus}</p>
        )}
        <Link href="/">
          <a className="inline-flex items-center justify-center px-4 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">На главную</a>
        </Link>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<ResultProps> = async (ctx) => {
  const sessionId = (ctx.query.session_id as string) || null;
  let paymentStatus: string | null = null;

  if (sessionId) {
    try {
      const stripe = new Stripe(getEnv('STRIPE_SECRET_KEY'), { apiVersion: '2020-08-27' });
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      paymentStatus = (session.payment_status || session.status || null) as string | null;
    } catch (e) {
      paymentStatus = null;
    }
  }

  return { props: { sessionId, paymentStatus } };
};


