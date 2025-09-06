import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useFormData } from '../context/FormContext';

export default function ChatPage() {
  const { update, data } = useFormData();
  const router = useRouter();
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! How can I help you today?' },
  ]);
  const [input, setInput] = useState('');

  function chooseCategory(cat) {
    update({ category: cat });
    // After choosing a category, go to the form page
  router.push('/form');
  }

  function send() {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    // Placeholder bot echo
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: `You said: ${trimmed}` }]);
    }, 400);
  }

  return (
    <>
      <Head>
        <title>Chat Bot | System</title>
      </Head>
    <section className="flex flex-col h-[70vh] max-h-[70vh] space-y-4">
        <div className="rounded border bg-white p-4">
          <h2 className="text-sm font-medium text-gray-700 mb-2">Select a category to continue</h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => chooseCategory('certificate')} className="px-3 py-2 rounded border hover:bg-gray-50">Certificate</button>
            <button onClick={() => chooseCategory('permit')} className="px-3 py-2 rounded border hover:bg-gray-50">Permit</button>
            <button onClick={() => chooseCategory('others')} className="px-3 py-2 rounded border hover:bg-gray-50">Others</button>
          </div>
          {data.category && (
            <p className="mt-2 text-xs text-gray-600">Selected: <span className="font-medium">{data.category}</span></p>
          )}
        </div>
        <h1 className="text-2xl font-semibold mb-4">Conversation</h1>
        <div className="flex-1 overflow-y-auto rounded border bg-white p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
              <span
                className={
                  'inline-block rounded px-3 py-2 ' +
                  (m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100')
                }
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            className="flex-1 rounded border px-3 py-2"
            placeholder="Type a message..."
          />
          <button onClick={send} className="px-4 py-2 rounded bg-blue-600 text-white">
            Send
          </button>
          <a href="/form" className="px-4 py-2 rounded border">Next: Form</a>
        </div>
      </section>
    </>
  );
}
