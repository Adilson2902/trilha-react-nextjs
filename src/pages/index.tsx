import { GetStaticProps } from 'next';
import Head from 'next/head';
import SubscribeButton from '../components/SubscribeButton';
import styles from './home.module.scss';
import { stripe } from '../services/stripe';

interface HomeProps {
   product : {
    priceId: string;
    amount: string
   }
}

export default function Home({ product } : HomeProps) {

  return (
    <>
      <Head>
        <title>Início | ig.news</title>
      </Head>
      <main className={styles.contentContainer}>
        <section className={styles.hero}>
          <span>ig.news · Publicações</span>
          <h1>O universo <span>React</span> em artigos.</h1>
          <p>
            Acesse todas as publicações <br/>
            <span>por {product.amount} ao mês</span>
          </p>

          <SubscribeButton  priceId={product.priceId}/>
        </section>

        <img src='/images/avatar.svg' alt='' />
      </main>
    </>
  )
}


export const getStaticProps: GetStaticProps = async () => {
  const price = await stripe.prices.retrieve("price_1LGruWGKWGqStouiEYTwWCEr");

  const product = {
    priceId: price.id,
    amount: new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price.unit_amount / 100)
  };

  return {
     props: {
        product
     },
     revalidate: 60 * 60 * 24,
  }
}
