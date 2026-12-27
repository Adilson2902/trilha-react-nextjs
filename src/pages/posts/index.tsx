import { useState } from 'react';
import Head  from 'next/head';
import { client } from '../../services/prismic';
import { RichText } from 'prismic-dom';
import styles from './styles.module.scss';
import Link from 'next/link';

interface IPage {
    slug: string,
    date: string,
    title: string,
    content:  string,
}

interface IPropsPage {
    page: IPage[],
}

export default function Posts({ page }: IPropsPage) {
  const [query, setQuery] = useState('');
  const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const search = normalize(query.trim());
  const results = page.filter(post => normalize(post.title + ' ' + post.content).includes(search));

  return (
    <>
      <Head><title>Artigos | ig.news</title></Head>
      <main className={styles.container}>
        <section className={styles.posts}>
          <h1>Artigos</h1>
          <label htmlFor="query">Buscar pelo título ou resumo</label>
          <input type="search" id="query" value={query} onChange={e => setQuery(e.target.value)} />
          <p role="status">{results.length === 0 ? 'Nenhum resultado. Tente outro termo.'
            : results.length === 1 ? '1 artigo' : `${results.length} artigos`}</p>
          {results.map(post => (
            <Link href={`/posts/${post.slug}`} key={post.slug}>
              <a>
                <time>{post.date}</time>
                <strong>{post.title}</strong>
                <p>{post.content}</p>
              </a>
            </Link>
          ))}
        </section>
      </main>
    </>
  );
}

export async function getStaticProps() {
  
    const page = await client.dangerouslyGetAll();

    const posts = page.map(i => ({
        slug: i.uid,
        date: new Date(i.last_publication_date).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        }),
        title: RichText.asText(i.data.title),
        content: i.data.content.find(content => content.type === "paragraph")?.text ?? ''
    }))
  
    return {
      props: {
        page: posts,
      },
    }
  }
