import Head from 'next/head';
import Layout, { siteTitle } from '../Components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p><strong>Loraine Ann Escritor</strong></p>
        <p>10 Things That Reqiure Zero Talent</p>
        <ul>
          <li>Being on time.</li>
          <li>Making an effort</li>
          <li>Being high energy</li>
          <li>Having a positive attitude</li>
          <li>Being passionate</li>
          <li>Using Good Body Language</li>
          <li>Being Coachable</li>
          <li>Doing A Little Extra</li>
          <li>Being Prepared</li>
          <li>Having A Strong Work Ethic</li>
        </ul>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>

      </section>
    </Layout>
  );
}