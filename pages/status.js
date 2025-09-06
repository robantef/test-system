import Head from 'next/head';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function StatusPage() {
  const [queue, setQueue] = useState(null);
  const router = useRouter();
  useEffect(() => {
    const q = typeof window !== 'undefined' ? sessionStorage.getItem('queueNumber') : null;
    setQueue(q);
  }, []);

  return (
    <>
      <Head>
        <title>Status | System</title>
      </Head>
      <section className="space-y-6">
        <h1 className="text-2xl font-semibold">Submission Complete</h1>
        <div className="rounded border bg-white p-6">
          <p className="text-green-700 font-medium">Your submission has been received.</p>
          <p className="mt-2 text-gray-700">
            Queue Number: <span className="font-semibold">{queue || '—'}</span>
          </p>
        </div>
        <div>
          <button onClick={() => router.push('/')} className="px-4 py-2 rounded border">Back to Landing</button>
        </div>
      </section>
    </>
  );
}
