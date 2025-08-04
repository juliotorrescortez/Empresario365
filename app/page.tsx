import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Bienvenido a Empresario365</h1>
      <p>Conviértete en un empresario con nuestras herramientas, productos y contenido educativo.</p>
      <nav>
        <ul>
          <li><Link href="/products">Productos</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/contact">Contacto</Link></li>
        </ul>
      </nav>
    </main>
  );
}