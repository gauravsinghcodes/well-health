import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Box, Truck } from 'lucide-react';
import { CURRENCY, PRODUCTS, formatPrice, getProductBySlug, largePhoto, type Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { PurchaseOptions } from '@/components/PurchaseOptions';
import { useEntrance, useSectionReveal } from '@/lib/gsap';

const Tube3DViewer = lazy(() =>
  import('@/components/Tube3DViewer').then(module => ({ default: module.Tube3DViewer }))
);

class ViewerBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p role="status">3D is unavailable. Choose a photo below.</p>
      : this.props.children;
  }
}

function Gallery({ product }: { product: Product }) {
  const [selected, select] = useState(0);
  return (
    <div className="gallery">
      <div className="photo" style={{ backgroundColor: product.tintBgHex }}>
        {selected < 0 ? (
          <ViewerBoundary>
            <Suspense fallback={<p role="status">Loading 3D view…</p>}>
              <Tube3DViewer product={product} className="h-full w-full" />
            </Suspense>
          </ViewerBoundary>
        ) : (
          <img
            src={product.images[selected]}
            srcSet={selected === 0 ? product.images[0] + ' 768w, ' + largePhoto(product) + ' 1536w' : undefined}
            sizes="(max-width: 760px) 100vw, 45vw"
            alt={product.name}
            fetchPriority="high"
          />
        )}
      </div>
      <div className="thumbs">
        {product.images.map((src, index) => (
          <button key={src} aria-label={'View image ' + (index + 1)} aria-pressed={selected === index}
            onClick={() => select(index)}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
        <button aria-pressed={selected < 0} onClick={() => select(selected < 0 ? 0 : -1)}>
          <Box size={19} /> {selected < 0 ? 'Photos' : '3D view'}
        </button>
      </div>
    </div>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const ref = useEntrance<HTMLDivElement>();
  const story = useSectionReveal<HTMLElement>();
  const related = PRODUCTS.filter(p => product.relatedSlugs.includes(p.slug));
  return (
    <div className="wrap detail">
      <Link to="/shop" className="back"><ArrowLeft size={17} /> Back to shop</Link>
      <section className="product-fold">
        <Gallery product={product} />
        <div ref={ref} className="product-info">
          <p className="muted">{product.flavour} · {product.netContents}</p>
          <h1>{product.shortName}</h1>
          <p>{product.shortDescription}</p>
          <PurchaseOptions product={product} />
          <p className="delivery"><Truck size={18} /> Free express shipping on orders of {formatPrice(CURRENCY.freeShippingThreshold)}+</p>
          <details><summary>Ingredients</summary><ul>{product.ingredients.map(text => <li key={text}>{text}</li>)}</ul></details>
          <details><summary>Targeted support</summary><ul>{product.targetedSupport.map(text => <li key={text}>{text}</li>)}</ul></details>
          <details><summary>How to use</summary><p>{product.howToUse}</p></details>
          <details><summary>Product information</summary><p>{product.description}</p>
            <p>{product.cleanLabelNotes.join(' · ')}</p><p>SKU {product.sku}</p>
          </details>
        </div>
      </section>
      <section ref={story} className="story" style={{ backgroundColor: product.tintBgHex }}>
        <h2>{product.storyHeadline}</h2>
        <p>{product.storyCopy}</p>
        <div>{product.storyPoints.map(point => (
          <div key={point.title}><b>{point.title}</b><p>{point.detail}</p></div>
        ))}</div>
      </section>
      <section className="section info">
        <h2>Common questions</h2>
        <div>{product.faqs.map(faq => (
          <details name="questions" key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>
        ))}</div>
      </section>
      <section className="related">
        <div className="row section-heading">
          <h2>More to explore</h2>
          <Link className="text-link" to="/shop">Shop all <ArrowUpRight size={17} /></Link>
        </div>
        <div className="product-grid">{related.map(p => <ProductCard product={p} key={p.id} />)}</div>
      </section>
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = slug && getProductBySlug(slug);
  if (!product) {
    return <div className="empty"><h1>Formula not found</h1><Link className="btn" to="/shop">Shop the range</Link></div>;
  }
  return <ProductDetails key={product.id} product={product} />;
}
