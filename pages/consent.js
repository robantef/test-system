import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useFormData } from '../context/FormContext';

export default function ConsentPage() {
  const { update } = useFormData();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  function continueNext() {
    if (!checked) return;
    update({ consent: true });
  router.push('/chat');
  }

  return (
    <>
      <Head>
        <title>Data Consent | System</title>
      </Head>
      <section className="space-y-6">
        <h1 className="text-2xl font-semibold">Data Consent</h1>
        <p className="text-gray-600">Please review and accept the data privacy notice.</p>
        <div className="bg-white border rounded p-4 space-y-4">
          <div className="text-sm text-gray-700">
            <p>
              We collect your information solely to process your intake. Your
              data will be handled according to our privacy policy.
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <span>I agree to the processing of my personal data.</span>
          </label>
          <div className="flex gap-3">
            <a href="/" className="px-4 py-2 rounded border">Back</a>
            <button
              onClick={continueNext}
              disabled={!checked}
              className={`px-4 py-2 rounded text-white ${checked ? 'bg-blue-600' : 'bg-blue-300 cursor-not-allowed'}`}
            >
              Continue
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
