import { createContext, useContext, useState } from 'react';

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [data, setData] = useState({
  category: '',
    firstName: '',
    lastName: '',
    email: '',
    notes: '',
    consent: false,
    queueNumber: null,
  });

  function update(partial) {
    setData((prev) => ({ ...prev, ...partial }));
  }

  function reset() {
    setData({
  category: '',
      firstName: '',
      lastName: '',
      email: '',
      notes: '',
      consent: false,
      queueNumber: null,
    });
  }

  return (
    <FormContext.Provider value={{ data, update, reset }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormData() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormData must be used within FormProvider');
  return ctx;
}
