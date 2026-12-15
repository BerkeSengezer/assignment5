import { useState } from 'react';
import ProductList from './components/ProductList.jsx';

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState('');
  return <main>
    <h1>React Product Dashboard</h1>
    <p>A simple product catalog built from reusable components.</p>
    <label htmlFor="name">Your name</label>
    <input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Type your name" />
    <p>Hello, {name}</p>
    <button type="button" onClick={() => setShowProducts((visible) => !visible)}>
      {showProducts ? 'Hide Products' : 'Show Products'}
    </button>
    {showProducts && <ProductList />}
  </main>;
}
