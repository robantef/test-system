import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useFormData } from '../context/FormContext';

export default function Home() {
  const { data, update } = useFormData();
  const router = useRouter();
  const [local, setLocal] = useState({
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    notes: data.notes || '',
  });

  function onChange(e) {
    const { name, value } = e.target;
    setLocal((p) => ({ ...p, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    update(local);
  router.push('/consent');
  }

  return (
    <>
      <Head>
        <title>Landing | System</title>
      </Head>
      <section className="space-y-6">
        <h1 className="text-3xl font-bold">System</h1>
        <p className="text-gray-600">Enter your basic details to begin, then proceed to consent form.</p>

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
              className="w-full rounded border px-3 py-2 min-h-[100px]"
              placeholder="Describe your concern..."
            />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Continue to Consent</button>
          </div>
        </form>
      </section>
    </>
  );
}
