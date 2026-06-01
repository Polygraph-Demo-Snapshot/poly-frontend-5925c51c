import { createContext, useContext, useEffect, useState } from 'react';
import { getTitle } from '@polydemo/data-access-products';

const TitleContext = createContext<string>('PolyShopping');

export function TitleProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState('PolyShopping');

  useEffect(() => {
    getTitle()
      .then((t) => setTitle(t))
      .catch(() => console.warn('Failed to fetch title from API, using fallback'));
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return <TitleContext.Provider value={title}>{children}</TitleContext.Provider>;
}

export function useTitle(): string {
  return useContext(TitleContext);
}
