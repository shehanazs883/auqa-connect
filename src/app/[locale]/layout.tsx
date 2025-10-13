
import {notFound} from 'next/navigation';
import {NextIntlClientProvider, useMessages} from 'next-intl';

import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { cn } from '@/lib/utils';
import { CartProvider } from '@/context/CartContext';

// Can be imported from a shared config
const locales = ['en', 'te'];

export default function LocaleLayout({children, params: {locale}}: {children: React.ReactNode, params: {locale: string}}) {
  if (!locales.includes(locale as any)) notFound();
  
  const messages = useMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <CartProvider>
        <div className={cn(
          'font-body antialiased flex flex-col min-h-screen',
          'bg-background'
        )}>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </CartProvider>
    </NextIntlClientProvider>
  );
}
