import '../styles/global.css';
import Layout from '../components/Layout';
import { FormProvider } from '../context/FormContext';

export default function MyApp({ Component, pageProps }) {
  return (
    <FormProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </FormProvider>
  );
}
