import React, { useEffect, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Author from '../components/Author';
import '../styles/academy.css';

export default function AuthorPage() {
  const [english, setEnglish] = useState(false);
  useEffect(() => {
    const lang = new URLSearchParams(location.search).get('lang');
    if (lang) setEnglish(lang === 'en');
    else {
      try {
        setEnglish(localStorage.getItem('academy.v2.ui') === 'en');
      } catch {
        // Keep Russian when browser storage is disabled.
      }
    }
  }, []);
  return <Author english={english} background={useBaseUrl('/orion.jpg')} />;
}
