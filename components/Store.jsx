
import React, { useEffect, useState } from 'react';

export default function Store() {
  const initialProducts = [
    { id: 1, title: 'Karpių valas 0.35mm, 500m', price: 19.9, img: '/images/valas.jpg', category: 'Valai', stock: 24, description: 'Aukštos kokybės monofilamentinis valas karpių žvejybai.' },
    { id: 2, title: 'Plūdė balansinė (komplektas)', price: 9.5, img: '/images/plude.jpg', category: 'Plūdės', stock: 50, description: 'Komplektas įvairių dydžių balansinių plūdes.' },
    { id: 3, title: 'Kabliukai karpiams, 10 vnt.', price: 5.2, img: '/images/kabliukai.jpg', category: 'Kabliukai', stock: 120, description: 'Aštrūs, korozijai atsparūs kabliukai.' },
    { id: 4, title: 'Bait boilie 1 kg', price: 12.0, img: '/images/boilie.jpg', category: 'Masalai', stock: 40, description: 'Skanūs boilie masalai, pritraukiantys karpius.' }
  ];
  const [products, setProducts] = useState(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem('carp_products_v1');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Visi');
  const [cart, setCart] = useState(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem('carp_cart_v1');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCheckout, setShowCheckout] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  useEffect(()=>{ if(typeof window !== 'undefined'){ localStorage.setItem('carp_products_v1', JSON.stringify(products)); } }, [products]);
  useEffect(()=>{ if(typeof window !== 'undefined'){ localStorage.setItem('carp_cart_v1', JSON.stringify(cart)); } }, [cart]);
  const categories = ['Visi', ...Array.from(new Set(products.map(p=>p.category)))];
  const filtered = products.filter(p=>{
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'Visi' || p.category === category;
    return matchesQuery && matchesCategory;
  });
  function addToCart(product){
    setCart(prev=>{ const found = prev.find(i=>i.id===product.id); if(found) return prev.map(i=>i.id===product.id?{...i,qty:i.qty+1}:i); return [...prev,{...product,qty:1}]; });
  }
  function changeQty(id, qty){ if(qty<1) return setCart(prev=>prev.filter(i=>i.id!==id)); setCart(prev=>prev.map(i=>i.id===id?{...i,qty}:i)); }
  function removeFromCart(id){ setCart(prev=>prev.filter(i=>i.id!==id)); }
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);
  function importCSV(file){
    const reader = new FileReader();
    reader.onload = e=>{
      const text = e.target.result;
      const lines = text.split(/\r?\n/).filter(Boolean);
      const headers = lines[0].split(',').map(h=>h.trim().toLowerCase());
      const rows = lines.slice(1).map(line=>{
        const cols = line.split(',');
        const obj={}; headers.forEach((h,i)=>obj[h]=cols[i]?cols[i].trim():'' );
        return obj;
      });
      const newProducts = rows.map((r,idx)=>({ id: Date.now()+idx, title: r.title||'','price': parseFloat(r.price)||0, category: r.category||'Kita', stock: parseInt(r.stock||'0',10)||0, description: r.description||'', img: r.image||'/images/placeholder.jpg'}));
      setProducts(prev=>[...newProducts,...prev]);
      alert('Importuota '+newProducts.length+' produktų');
    };
    reader.readAsText(file);
  }
  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Karpių Žvejyba — Parduotuvė</h1>
          <p className="text-sm text-slate-600">Įranga karpių žvejybai</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={()=>setAdminMode(a=>!a)} className="px-3 py-2 border rounded">{adminMode?'Išeiti':'Admin'}</button>
          <button onClick={()=>setShowCheckout(true)} className="px-4 py-2 bg-emerald-600 text-white rounded">Krepšelis ({cart.reduce((s,i)=>s+i.qty,0)})</button>
        </div>
      </header>
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1 bg-white p-4 rounded shadow">
          <label className="block text-sm font-medium mb-2">Paieška</label>
          <input value={query} onChange={e=>setQuery(e.target.value)} className="w-full border rounded px-3 py-2 mb-4" placeholder="Ieškoti..." />
          <label className="block text-sm font-medium mb-2">Kategorija</label>
          <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full border rounded px-3 py-2 mb-4">{categories.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <div className="text-sm text-slate-600">Pristatymas Lietuvoje</div>
          {adminMode && <div className="mt-4"><h4 className="font-semibold mb-2">Admin</h4><input type="file" accept=".csv" onChange={e=>e.target.files[0]&&importCSV(e.target.files[0])} /></div>}
        </aside>
        <section className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p=>(
              <article key={p.id} className="bg-white rounded shadow overflow-hidden flex flex-col">
                <img src={p.img} alt={p.title} className="h-48 w-full object-cover" />
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <div className="text-sm text-slate-600 my-2 flex-1">{p.description}</div>
                  <div className="text-xs text-slate-500">Likutis: {p.stock}</div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-xl font-bold">€{p.price.toFixed(2)}</div>
                    <div className="flex gap-2">
                      <button onClick={()=>addToCart(p)} className="px-3 py-2 bg-blue-600 text-white rounded">Į krepšelį</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="max-w-6xl mx-auto mt-8 text-sm text-slate-500">© {new Date().getFullYear()} Karpių Parduotuvė</footer>

      {showCheckout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded shadow p-6">
            <div className="flex items-center justify-between mb-4"><h2 className="text-2xl font-semibold">Krepšelis</h2><button onClick={()=>setShowCheckout(false)} className="text-slate-600">Uždaryti</button></div>
            {cart.length===0? <div className="text-slate-600">Krepšelis tuščias</div> : (
              <div className="space-y-4">
                {cart.map(item=>(
                  <div key={item.id} className="flex items-center gap-4 border-b pb-3">
                    <img src={item.img} alt={item.title} className="w-20 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-slate-600">€{item.price.toFixed(2)} x {item.qty} = €{(item.price*item.qty).toFixed(2)}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <button onClick={()=>changeQty(item.id,item.qty-1)} className="px-2 py-1 border rounded">-</button>
                        <div className="px-3">{item.qty}</div>
                        <button onClick={()=>changeQty(item.id,item.qty+1)} className="px-2 py-1 border rounded">+</button>
                        <button onClick={()=>removeFromCart(item.id)} className="ml-4 text-red-600">Pašalinti</button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="text-right font-semibold">Viso: €{total}</div>
                <div className="flex justify-end gap-3 mt-2">
                  <button onClick={()=>{ setCart([]); setShowCheckout(false); }} className="px-4 py-2 border rounded">Išvalyti</button>
                  <button onClick={()=>{ alert('Simuliacija: užsakymas pateiktas'); setCart([]); setShowCheckout(false); }} className="px-4 py-2 bg-emerald-600 text-white rounded">Pateikti užsakymą</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
