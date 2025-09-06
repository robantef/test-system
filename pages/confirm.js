import Head from 'next/head';
import { useFormData } from '../context/FormContext';
import { useRouter } from 'next/router';

export default function ConfirmPage() {
  const { data } = useFormData();
  const router = useRouter();

  function submit() {
    // Simulate submission and redirect to status page with a mock queue number
    const q = Math.floor(1000 + Math.random() * 9000);
    sessionStorage.setItem('queueNumber', String(q));
  router.push('/status');
  }

  return (
    <>
      <Head>
        <title>Confirmation | System</title>
      </Head>
      <section className="space-y-6">
        <h1 className="text-2xl font-semibold">Confirm Details</h1>
        <div className="bg-white border rounded p-4">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <SummaryItem label="Category" value={data.category} />
            <SummaryItem label="First Name" value={data.firstName} />
            <SummaryItem label="Last Name" value={data.lastName} />
            <SummaryItem label="Email" value={data.email} />
            <SummaryItem label="Notes" value={data.notes} full />
          </dl>
        </div>
        <div className="flex gap-3">
          <a href="/form" className="px-4 py-2 rounded border">Edit</a>
          <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white">Submit</button>
        </div>
      </section>
    </>
  );
}

function SummaryItem({ label, value, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-medium">{value || <span className="text-gray-400">—</span>}</dd>
    </div>
  );
}
