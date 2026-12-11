import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import ProductPurchase from "@/components/ProductPurchase";
import { products, money } from "@/lib/products";

export function generateStaticParams() { return products.map(product => ({ slug: product.slug })); }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const enquiry = `https://api.whatsapp.com/send?phone=923122233663&text=${encodeURIComponent(`Hello VELTRON, I am interested in ${product.name}. Please share availability and more details.`)}`;

  return <main>
    <header className="nav"><Link href="/" className="logo">VELTRON<span>®</span></Link><Link href="/#collection">← BACK TO COLLECTION</Link><Link href="/" className="product-bag-link">SHOP / BAG</Link></header>
    <section className="detail">
      <div><Gallery images={product.images} name={product.name}/></div>
      <div className="detail-copy">
        <p className="eyebrow">{product.brand} · {product.category}</p><h1>{product.name}</h1><strong className="detail-price">{money(product.price)}</strong>
        <p>{product.description}</p>
        <div className="specs"><h3>DETAILS</h3>{product.specs.map(spec => <p key={spec}>— {spec}</p>)}</div>
        <div className="purchase-actions"><ProductPurchase slug={product.slug}/><a className="gold-button enquire-button" href={enquiry} target="_blank" rel="noopener noreferrer">ENQUIRE ON WHATSAPP ↗</a></div>
        <div className="product-video"><h3>WATCH IN MOTION</h3><video controls playsInline preload="metadata" poster={product.images[0]}><source src={product.video} type="video/mp4"/>Your browser does not support video playback.</video></div>
        <p className="fine">Product images and video are from footage supplied for this listing. Technical specifications not visible in the footage are not claimed. Please confirm availability and product details with VELTRON before ordering.</p>
        <Link href="/#collection" className="back">CONTINUE EXPLORING →</Link>
      </div>
    </section>
    <footer><Link href="/" className="logo">VELTRON<span>®</span></Link><p>EVERY SECOND DEFINES YOU.</p><small>© 2026 VELTRON</small></footer>
  </main>;
}
