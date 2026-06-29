import type { AppProps } from 'next/app'
import Head from 'next/head'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Meridian Film Collective" />
        <meta name="theme-color" content="#0d0d16" />
        <meta
          name="description"
          content="Meridian Film Collective restores and screens overlooked cinema from Central and Eastern Europe. Founded Berlin, 2009."
        />
        <meta
          property="og:description"
          content="Meridian Film Collective restores and screens overlooked cinema from Central and Eastern Europe. Founded Berlin, 2009."
        />
        <meta property="og:image" content="/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@meridianfilm" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
