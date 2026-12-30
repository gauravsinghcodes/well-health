import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Dialog } from './Dialog';
import { PurchaseOptions } from './PurchaseOptions';

export function QuickViewModal() {
  const { quickViewProduct: product, closeQuickView } = useStore();
  if (!product) return null;
  return (
    <Dialog variant="panel" title={'Quick view ' + product.shortName} className="quick" onClose={closeQuickView}>
      <img src={product.images[0]} alt={product.shortName} />
      <div>
        <p className="muted">{product.flavour} · {product.netContents}</p>
        <h2>{product.shortName}</h2>
        <p>{product.shortDescription}</p>
        <PurchaseOptions product={product} />
        <Link className="text-link" onClick={closeQuickView} to={'/product/' + product.slug}>
          View full details <ArrowUpRight size={17} />
        </Link>
      </div>
    </Dialog>
  );
}
