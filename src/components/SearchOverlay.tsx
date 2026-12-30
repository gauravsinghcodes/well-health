import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { PRODUCTS, matchesProduct, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Dialog } from './Dialog';

const terms = ['Glutathione', 'Apple cider vinegar', 'Vitamin C', 'Biotin', 'Magnesium', 'Combo'];

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const results = PRODUCTS.filter(product => matchesProduct(product, query));
  if (!isSearchOpen) return null;

  function close() {
    setSearchOpen(false);
    setQuery('');
  }

  return (
    <Dialog title="Search" variant="panel" onClose={close} className="search-dialog">
      <h2>Find a formula</h2>
      <label className="search-field">
        <Search size={19} />
        <input type="search" value={query} data-focus aria-label="Search by formula, flavour or ingredient"
          onChange={event => setQuery(event.target.value)} placeholder="Formula, flavour or ingredient" />
      </label>
      <div className="filters">
        {terms.map(term => <button key={term} className="chip" aria-pressed={query === term}
          onClick={() => setQuery(query === term ? '' : term)}>{term}</button>)}
      </div>
      <div className="row">
        <span role="status">{results.length} {results.length === 1 ? 'result' : 'results'}</span>
        <Link className="text-link" to="/shop" onClick={close}>Shop all <ArrowUpRight size={16} /></Link>
      </div>
      {results.length === 0 && <p>Try another ingredient or check the spelling.</p>}
      {results.map(p => (
        <Link className="search-result" to={'/product/' + p.slug} key={p.slug} onClick={close}>
          <img src={p.images[0]} alt="" />
          <span>{p.shortName}<small>{p.flavour}</small></span>
          {formatPrice(p.price)}
        </Link>
      ))}
    </Dialog>
  );
}
