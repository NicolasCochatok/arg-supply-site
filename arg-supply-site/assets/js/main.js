/* Global helpers */
(function(){
  const cfg = window.SITE_CONFIG || {phone:'', email:''};

  // Splash hide on load
  window.addEventListener('load', () => {
    const splash = document.getElementById('splash');
    if(splash){ setTimeout(()=> splash.classList.add('hide'), 600); }
    const year = document.getElementById('year');
    if(year){ year.textContent = new Date().getFullYear(); }
  });

  // Delegate contact actions
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('[data-action="contact-whatsapp"]');
    if(a){ e.preventDefault(); openWhatsApp(); }
    const b = e.target.closest('[data-action="contact-email"]');
    if(b){ e.preventDefault(); openEmail(); }
    const c = e.target.closest('[data-action="consultar-producto"]');
    if(c){ e.preventDefault(); openConsult(c.dataset.payload || 'Consulta'); }
  });

  function digits(v){ return (v||'').replace(/\D+/g,''); }

  function openWhatsApp(text){
    const base = 'https://wa.me/' + digits(cfg.phone || '');
    const query = text ? ('?text=' + encodeURIComponent(text)) : '';
    window.open(base + query, '_blank');
  }
  function openEmail(subject, body){
    const mail = 'mailto:' + (cfg.email||'') + '?subject=' + encodeURIComponent(subject||'Consulta') + '&body=' + encodeURIComponent(body||'');
    window.location.href = mail;
  }
  function openConsult(detail){
    const msg = 'Hola, me interesa:\n' + detail + '\n\n— Enviado desde ' + (cfg.brand||'el sitio');
    openWhatsApp(msg);
  }

  // Render featured on home
  if(document.getElementById('featured-grid')){
    const featured = PRODUCTS.filter(p=>p.featured).slice(0,4);
    renderProducts(featured, 'featured-grid');
  }

  // Products page logic
  if(document.getElementById('products-grid')){
    // Fill category filter
    const cats = Array.from(new Set(PRODUCTS.map(p=>p.category))).sort();
    const sel = document.getElementById('filter-category');
    cats.forEach(c=>{
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      sel.appendChild(opt);
    });

    const state = { q:'', cat:'', sort:'featured' };
    const gridId = 'products-grid';

    function apply(){
      let list = PRODUCTS.slice();
      if(state.q){
        const q = state.q.toLowerCase();
        list = list.filter(p=>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.tags||[]).some(t=>t.toLowerCase().includes(q))
        );
      }
      if(state.cat){
        list = list.filter(p=> p.category === state.cat);
      }
      if(state.sort === 'az'){ list.sort((a,b)=> a.name.localeCompare(b.name)); }
      if(state.sort === 'za'){ list.sort((a,b)=> b.name.localeCompare(a.name)); }
      if(state.sort === 'featured'){ list.sort((a,b)=> (b.featured|0) - (a.featured|0)); }

      renderProducts(list, gridId);
      document.getElementById('empty-state')?.classList.toggle('d-none', list.length>0);
    }

    document.getElementById('search').addEventListener('input', (e)=>{ state.q = e.target.value; apply(); });
    document.getElementById('filter-category').addEventListener('change', (e)=>{ state.cat = e.target.value; apply(); });
    document.getElementById('sort').addEventListener('change', (e)=>{ state.sort = e.target.value; apply(); });

    apply();
  }

  // Combos page
  if(document.getElementById('combos-grid')){
    const grid = document.getElementById('combos-grid');
    grid.innerHTML = COMBOS.map(c=> comboCard(c)).join('');
  }

  // Contact form handler
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const inputs = form.querySelectorAll('input, textarea');
      const data = {};
      inputs.forEach(i=> data[i.previousElementSibling?.textContent?.trim() || i.name || 'campo'] = i.value);
      const body = Object.entries(data).map(([k,v])=> k + ': ' + v).join('\n');
      openEmail('Consulta desde el sitio', body);
      setTimeout(()=> openWhatsApp('Consulta web — ' + body), 400);
    });
  }

  // Render helpers
  function productCard(p){
    const tagBadges = (p.tags||[]).map(t=> `<span class="badge badge-cert me-1">${t}</span>`).join('');
    const unit = p.unit ? `<span class="text-muted small"> · ${p.unit}</span>` : '';
    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <div class="card product-card h-100 border-0 shadow-sm">
          <img src="${p.image||'assets/img/placeholder.svg'}" class="card-img-top" alt="${p.name}" style="aspect-ratio: 4/3; object-fit: cover;">
          <div class="card-body d-flex flex-column">
            <h3 class="h6 mb-1">${p.name}</h3>
            <p class="small text-muted mb-2">${p.category}${unit}</p>
            <div class="mb-3">${tagBadges}</div>
            <div class="mt-auto d-grid gap-2">
              <a href="#" class="btn btn-primary" data-action="consultar-producto"
                 data-payload="Producto: ${p.name} (SKU ${p.sku})%0ACategoría: ${p.category}%0AUnidad: ${p.unit||''}%0A${(p.tags||[]).join(', ')}">
                 Consultar
              </a>
              <button class="btn btn-outline-secondary" type="button" onclick="navigator.clipboard.writeText('${p.name} — SKU ${p.sku}'); this.textContent='Copiado'; setTimeout(()=>this.textContent='Copiar título',1500)">
                Copiar título
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderProducts(list, gridId){
    const grid = document.getElementById(gridId);
    grid.innerHTML = list.map(p=> productCard(p)).join('');
  }

  function comboCard(c){
    const items = c.items.map(i=> `<li>${i.qty} × ${i.name}</li>`).join('');
    const note = c.note ? `<p class="small text-muted mb-0">${c.note}</p>` : '';
    return `
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body d-flex flex-column">
            <div class="d-flex align-items-start justify-content-between mb-2">
              <h3 class="h6 mb-0">${c.name}</h3>
              <span class="badge text-bg-primary">${c.tier}</span>
            </div>
            <p class="small text-muted mb-2">${c.desc||''}</p>
            <ul class="small mb-3 ps-3">${items}</ul>
            ${note}
            <div class="mt-auto d-grid gap-2">
              <a class="btn btn-primary" href="#" data-action="consultar-producto"
                 data-payload="Combo: ${c.name}%0ADetalle:%0A- ${c.items.map(i=> i.qty+' × '+i.name).join('%0A- ')}">
                 Consultar combo
              </a>
              <a class="btn btn-outline-secondary" href="products.html">Agregar más productos</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }
})();