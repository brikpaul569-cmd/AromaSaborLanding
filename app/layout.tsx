import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { ThemeProvider } from 'next-themes'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aroma y Sabor | Pastelería Gourmet',
  description:
    'Tortas artesanales, postres gourmet y catering premium en Bogotá. Sabores que despiertan emociones desde 2015.',
  generator: 'Aroma y Sabor',
  keywords: ['pastelería', 'tortas artesanales', 'Bogotá', 'catering', 'postres gourmet', 'Aroma y Sabor'],
  openGraph: {
    title: 'Aroma y Sabor | Pastelería Gourmet',
    description: 'Tortas artesanales y postres gourmet que transforman cada momento en una experiencia única.',
    locale: 'es_CO',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
}
`,
          }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
