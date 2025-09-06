import Head from 'next/head';
import { useFormData } from '../context/FormContext';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function FormPage() {
  const { data, update } = useFormData();
  const router = useRouter();
  const [local, setLocal] = useState({
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    notes: data.notes || '',
  });

  useEffect(() => {
    // If no category selected, send user back to chat to choose one
    if (typeof window !== 'undefined' && !data.category) {
      router.replace('/chat');
    }
  }, [data.category, router]);

  function onChange(e) {
    const { name, value } = e.target;
    setLocal((p) => ({ ...p, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    update(local);
  router.push('/confirm');
  }

  return (
    <>
      <Head>
        <title>Form | System</title>
      </Head>
      <section className="space-y-6">
        <h1 className="text-2xl font-semibold"> Form</h1>
        <div className="text-sm text-gray-700">
          Category: <span className="font-medium">{data.category || '—'}</span>
        </div>
        <form onSubmit={onSubmit} className="bg-white border rounded p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">First Name</label>
              <input
                name="firstName"
                value={local.firstName}
                onChange={onChange}
                className="w-full rounded border px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Last Name</label>
              <input
                name="lastName"
                value={local.lastName}
                onChange={onChange}
                className="w-full rounded border px-3 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={local.email}
              onChange={onChange}
              className="w-full rounded border px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Notes</label>
            <textarea
              name="notes"
              value={local.notes}
              onChange={onChange}
              className="w-full rounded border px-3 py-2 min-h-[120px]"
              placeholder="Describe your concern..."
            />
          </div>

          <div className="flex gap-3">
            <a href="/chat" className="px-4 py-2 rounded border">Back</a>
            <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">
              Review
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
