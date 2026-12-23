"use strict";
const $ = selector => document.querySelector(selector);
const main = $("main"), modal = $("dialog");
const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
const money = cents => (cents < 0 ? "−" : "") + "$" + (Math.abs(cents) / 100).toFixed(2);
const cents = value => Math.round(Number(value) * 100);
const stamp = value => esc(value.slice(0,16).replace("T"," "));
const today = () => new Date().toLocaleDateString("sv-SE");
const sum = (rows, prop) => rows.reduce((n, row) => n + row[prop], 0);
const button = (text, action, id = "", cls = "light") =>
  `<button type="button" data-action="${action}" data-id="${id}" class="${cls}">${esc(text)}</button>`;
const badge = (text, warning = false) => `<span class="badge ${warning ? "warn" : ""}">${esc(text)}</span>`;
const field = (label, name, value = "", attrs = "required") =>
  `<label>${esc(label)}<input name="${name}" value="${esc(value)}" ${attrs}></label>`;
const metric = (name, value) => `<div class="metric"><small>${esc(name)}</small><strong>${esc(value)}</strong></div>`;
const empty = text => `<div class="empty">${esc(text)}</div>`;
function table(headings, rows) {
  if (!rows.length) return empty("No records to show.");
  return `<div class="table"><table><thead><tr>${headings.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
const notice = message => { $("#notice").textContent = message; };
const cart = new Map();
modal.addEventListener("close", () => { if (!modal.open) modal.replaceChildren(); });
let state = {}, view = "Register", busy = false, saleKey = crypto.randomUUID();
let period = {from:today(), to:today()};
const isAdmin = () => state.user?.role === "admin";
const product = id => state.products.find(p => p.id === id);
const active = () => state.products.filter(p => p.active);
const low = () => active().filter(p => p.stock <= p.threshold);
const linesFor = id => state.lines.filter(l => l.sale === id);
const returnsFor = id => state.refunds.filter(r => r.sale === id);

async function api(action, data = {}) {
  const response = await fetch("/api", action ? {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...data, action})
  } : {});
  const body = await response.json();
  if (!response.ok) {
    if (response.status === 401 && state.user) {
      modal.close();
      state = {};
      cart.clear();
      render();
    }
    throw Error(body.error);
  }
  return body;
}

async function refresh() {
  const next = await api();
  if (!next.user || next.user.id !== state.user?.id) {
    cart.clear();
    view = "Register";
    saleKey = crypto.randomUUID();
  }
  state = next;
  for (const [id, qty] of cart) {
    if (!product(id)?.active || product(id).stock < qty) {
      cart.delete(id);
      notice("Unavailable items removed. Review the cart before charging.");
    }
  }
  render();
}

function login() {
  main.innerHTML = `<section class="login panel">
    <p class="eyebrow">Business POS · Local workspace</p>
    <h1>${state.setup ? "Set up your shop" : "Welcome back"}</h1>
    <p class="muted">${state.setup ? "Create the administrator account. Keep your password safe: there is no online recovery." : "Sign in to open the register."}</p>
    <form class="stack" id="auth">
    ${field("Username","name","","required autocomplete=username maxlength=40")}
    ${field("Password","password","",`type=password required maxlength=128 minlength=10 autocomplete=${state.setup?"new":"current"}-password`)}
    ${state.setup ? '<small>Use at least 10 characters.</small><label class="tick"><input type="checkbox" name="sample" checked>Include four sample café products</label>' : ""}
    <button>${state.setup ? "Create administrator" : "Sign in"}</button></form></section>`;
}

function render() {
  $("nav").replaceChildren();
  $("#account").replaceChildren();
  if (!state.user) return login();
  const pages = {Register:register, Sales:historyPage};
  if (isAdmin()) Object.assign(pages, {Inventory:inventory, Suppliers:suppliers, Reports:reports, Staff:staff});
  if (!pages[view]) view = "Register";
  $("nav").innerHTML = Object.keys(pages).map(name =>
    `<button data-view="${name}" ${view === name ? 'aria-current="page"' : ""}>${name}</button>`).join("");
  $("#account").innerHTML = `<span>${esc(state.user.name)} · ${state.user.role}</span>${button("Sign out","logout","","")}`;
  main.innerHTML = `<div class="spread"><div><p class="eyebrow">Oak Counter · ${today()}</p><h1>${view}</h1></div>
    <div class="actions">${isAdmin() && low().length ? button(`${low().length} low stock`, "low") : ""}${button("Refresh","refresh")}</div></div><div id="page"></div>`;
  pages[view]();
}

function register() {
  $("#page").innerHTML = `<div class="shop"><section class="stack">
    <form id="scan" class="row"><input aria-label="Scan barcode or search" placeholder="Scan a barcode or search by name" autocomplete="off" id="code" required><button>Add item</button></form>
    <small>Focus the field and scan with a USB or Bluetooth keyboard scanner set to send Enter. You can also type a code like 101.</small>
    <div class="grid" id="products"></div></section>
    <section class="panel stack"><div class="spread"><h2>Current sale</h2>${button("Clear","clear")}</div>
    <div id="basket"></div><form id="payment" class="stack">
    ${field("Discount (%)","percent",0,"type=number min=0 max=100 required")}
    <div id="summary" class="numbers"></div>
    ${field("Cash received ($)","paid","","type=number min=0 max=2000000 step=0.01 required placeholder=0.00")}
    <div class="spread"><strong id="change" aria-live="polite"></strong>${button("Exact cash","exact")}</div>
    <button class="accent" id="charge">Complete cash sale</button></form></section></div>`;
  $("#code").oninput = catalog;
  $("#payment").oninput = () => { saleKey = crypto.randomUUID(); totals(); };
  catalog();
  basket();
  $("#code").focus({preventScroll:true});
}

function catalog() {
  const term = $("#code").value.trim().toLowerCase();
  $("#products").innerHTML = active().filter(p => `${p.code} ${p.name}`.toLowerCase().includes(term)).map(p =>
    `<button type="button" class="product" data-action="add" data-id="${p.id}" ${p.stock ? "" : "disabled"}>
    <small>#${esc(p.code)}</small><strong>${esc(p.name)}</strong><b>${money(p.price)}</b>
    ${badge(p.stock ? `${p.stock} in stock` : "Sold out",p.stock<=p.threshold)}</button>`).join("") || empty("No matching products.");
}

function adjust(id, delta) {
  const p = product(id), qty = (cart.get(id) || 0) + delta;
  if (qty > Math.min(p.stock,10000)) return notice("Quantity exceeds available stock or the per-sale limit.");
  if (qty > 0) cart.set(id,qty);
  else cart.delete(id);
  saleKey = crypto.randomUUID();
  $("#code").value = "";
  catalog();
  basket();
  $("#code").focus({preventScroll:true});
}

function basket() {
  $("#basket").innerHTML = [...cart].map(([id,qty]) => {
    const p = product(id);
    return `<div class="line spread"><div>${esc(p.name)}<small>${money(p.price)} each</small></div>
      <div class="actions">${button("−","minus",id)}${qty}${button("+","add",id)}<b>${money(p.price*qty)}</b></div></div>`;
  }).join("") || empty("Choose a product to begin.");
  totals();
}

function totals() {
  const form = $("#payment").elements;
  const subtotal = [...cart].reduce((n,[id,qty]) => n + product(id).price * qty,0);
  const discount = Math.round(subtotal * Number(form.percent.value) / 100);
  const tax = Math.round((subtotal-discount)*state.rate/100);
  const total = subtotal-discount+tax;
  const change = cents(form.paid.value)-total;
  $("#summary").innerHTML = amounts({subtotal, discount, tax, total, rate:state.rate});
  $("#change").textContent = change < 0 ? `Still due ${money(-change)}` : `Change ${money(change)}`;
  $("#charge").disabled = !cart.size;
  return total;
}

function amounts(s) {
  return [["Subtotal",s.subtotal],["Discount",-s.discount],[`Tax (${s.rate}%)`,s.tax],["Total",s.total]].map(([label,value]) =>
    `<div class="spread ${label==="Total"?"total":""}"><span>${label}</span><b>${money(value)}</b></div>`).join("");
}

function show(title, html) {
  modal.innerHTML = `<div class="spread"><h2 id="dialogTitle">${esc(title)}</h2>${button("Close","close")}</div>
    <p class="error" role="alert"></p>${html}`;
  if (!modal.open) modal.showModal();
}

function edit(title, action, fields, id, submit = "Save") {
  show(title, `<form id="${action}" data-id="${id || ""}" class="stack">${fields}<button>${submit}</button></form>`);
}

function inventory() {
  $("#page").innerHTML = `<div class="stats">${metric("Active products",active().length)}${metric("Units on hand",sum(active(),"stock"))}
    ${metric("At or below reorder point", low().length)}${metric("Retail value",money(active().reduce((n,p)=>n+p.stock*p.price,0)))}</div>
    <section class="panel"><div class="spread"><h2>Products</h2>${button("Add product","product","","accent")}</div>
    <div class="row"><input type="search" id="filter" placeholder="Name or barcode" aria-label="Filter inventory">
    <label class="tick"><input id="onlyLow" type="checkbox">Low stock only</label></div>
    <div id="productRows"></div><small class="space">Archive removes a zero-stock item from sale while keeping its history. Restore it to sell again.</small></section>
    <section class="panel"><h2>Stock movements</h2>${table(["When","Product","Change","Balance","Reason","Staff"],state.movements.map(m =>
      [stamp(m.created),esc(m.name),m.delta>0?"+"+m.delta:m.delta,m.balance,esc(m.reason)+(m.sale?` #${m.sale}`:""),esc(m.staff)]))}</section>`;
  $("#filter").oninput = $("#onlyLow").onchange = inventoryRows;
  inventoryRows();
}

function inventoryRows() {
  const term = $("#filter").value.toLowerCase().trim();
  const products = $("#onlyLow").checked ? low() : state.products;
  $("#productRows").innerHTML = table(["Product","Price","On hand","Alert at","Supplier","Manage"],products
    .filter(p => `${p.code} ${p.name}`.toLowerCase().includes(term)).map(p => [
      `${esc(p.name)}<small>${esc(p.code)}</small>`, money(p.price), badge(p.stock,p.stock<=p.threshold), p.threshold,
      esc(state.suppliers.find(s=>s.id===p.supplier)?.name || "—"),
      `<div class="actions">${p.active ? button("Edit","product",p.id)+button("Stock in/out","stock",p.id) : badge("Archived")}
       ${button(p.active?"Archive":"Restore","archive",p.id)}</div>`]));
}

function productForm(id) {
  const p = product(id) || {};
  edit(id?"Edit product":"Add product","product",
    field("Name","name",p.name)+field("Barcode / SKU","code",p.code,"required maxlength=48 autocomplete=off")+
    field("Unit price ($)","price",p.price?(p.price/100).toFixed(2):"","type=number min=0.01 step=0.01 required")+
    field("Low stock alert at","threshold",p.threshold??3,"type=number min=0 required")+
    `<label>Supplier<select name="supplier"><option value="">Unassigned</option>${state.suppliers.filter(s=>s.active).map(s =>
      `<option value="${s.id}" ${p.supplier===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select></label>
    <small>Use Stock in/out to record deliveries and adjustments.</small>`, id);
}

function suppliers() {
  $("#page").innerHTML = `<section class="panel space"><div class="spread"><h2>Supplier directory</h2>${button("Add supplier","supplier","","accent")}</div>
    ${table(["Supplier","Contact","Products","Actions"],state.suppliers.map(s=>[
      esc(s.name),esc(s.contact),state.products.filter(p=>p.supplier===s.id).map(p=>esc(p.name)).join(", ")||"—",
      `<div class="actions">${s.active?button("Edit","supplier",s.id):badge("Archived")}${button(s.active?"Archive":"Restore","archiveSupplier",s.id)}</div>`]))}</section>`;
}

function staff() {
  $("#page").innerHTML = `<section class="panel space"><div class="spread"><h2>Shop access</h2>${button("Add cashier","cashier","","accent")}</div>
    <p>Cashiers can sell, apply discounts and reprint receipts. Administrators also manage inventory, reports, returns and staff.</p>
    ${table(["Username","Role","Status","Access"],state.users.map(u=>[esc(u.name),u.role,badge(u.active?"Active":"Disabled",!u.active),
      u.role==="cashier"?button(u.active?"Disable":"Enable","access",u.id):"Owner"]))}</section>`;
}

function historyPage() {
  $("#page").innerHTML = `<section class="panel space"><h2>Receipt history</h2>
    <input id="search" type="search" placeholder="Receipt number, date, product or cashier" aria-label="Search sales"><div id="receipts"></div></section>`;
  const update = () => {
    const term = $("#search").value.trim().toLowerCase();
    const rows = state.sales.filter(s => `#${s.id} ${s.created} ${s.cashier} ${linesFor(s.id).map(l=>l.name+" "+l.code).join(" ")}`.toLowerCase().includes(term));
    $("#receipts").innerHTML = table(["Receipt","Date","Cashier","Discount","Charged","Refunded","Details"],rows.map(s =>
      ["#"+s.id,stamp(s.created),esc(s.cashier),money(s.discount),money(s.total),money(sum(returnsFor(s.id),"amount")),button("View","receipt",s.id)]));
  };
  $("#search").oninput = update;
  update();
}

function receipt(id) {
  const s = state.sales.find(s=>s.id===id), returns = returnsFor(id);
  show(`Oak Counter · Receipt #${id}`, `<p>${stamp(s.created)} · ${esc(s.cashier)} · Cash · USD</p>
    ${linesFor(id).map(l=>`<div class="line"><div class="spread"><strong>${esc(l.name)}</strong><b>${money(l.price*l.qty)}</b></div>
      <small>${esc(l.code)} · ${l.qty} × ${money(l.price)} · ${l.returned} returned</small>
      ${isAdmin() && l.qty>l.returned ? button("Return / refund","refund",`${id}:${l.product}`):""}</div>`).join("")}
    <div class="space">${amounts(s)}<p>Cash ${money(s.paid)} · Change <b>${money(s.paid-s.total)}</b></p></div>
    ${returns.map(r=>`<div class="line">Refund #${r.id} · ${money(r.amount)} · ${r.qty} × ${esc(r.name)}
      <small>${stamp(r.created)} · ${esc(r.cashier)} · ${esc(r.reason)} · ${r.restock?"Restocked":"No restock"}</small></div>`).join("")}
    ${returns.length?`<p>Net sale: ${money(s.total-sum(returns,"amount"))}</p>`:""}
    ${button("Print receipt","print","","accent")}`);
}

function returnForm(sale, productId) {
  const l = linesFor(sale).find(line=>line.product===productId);
  const available = l.qty-l.returned;
  edit(`Return · ${l.name}`,"refund",
    `<p>Receipt #${sale} · ${available} remaining. Refund includes the original discount and tax.</p>`+
    field("Quantity","qty",1,`type=number min=1 max=${available} required`)+field("Reason","reason")+
    '<label class="tick"><input type="checkbox" name="restock" checked>Return to stock (untick for damaged items)</label><strong id="quote"></strong>',
    productId,"Confirm cash refund");
  const form = $("#refund");
  form.dataset.sale = sale;
  form.dataset.returned = l.returned;
  form.dataset.key = crypto.randomUUID();
  const share = n => Math.round(l.amount*n/l.qty);
  const quote = () => {
    const n = Number(form.elements.qty.value);
    $("#quote").textContent = n>=1 && n<=available ? `Cash to return: ${money(share(l.returned+n)-share(l.returned))}` : "";
  };
  form.elements.qty.oninput = quote;
  quote();
}

function reports() {
  $("#page").innerHTML = `<section class="panel space"><h2>Cash flow</h2><form id="range" class="row">
    ${field("From","from",period.from,"type=date required")}${field("Through","to",period.to,"type=date required")}
    <button>Apply dates</button></form><div id="results"></div></section>`;
  reportRows();
}

function reportRows() {
  const within = r => r.created.slice(0,10)>=period.from && r.created.slice(0,10)<=period.to;
  const sales = state.sales.filter(within), refunds = state.refunds.filter(within);
  const taken = sum(sales,"total"), back = sum(refunds,"amount");
  const totals = new Map();
  function record(line, units, amount) {
    const row = totals.get(line.product) || {name:line.name, units:0, amount:0};
    row.units += units;
    row.amount += amount;
    totals.set(line.product,row);
  }
  for (const s of sales) for (const l of linesFor(s.id)) record(l,l.qty,l.amount);
  for (const r of refunds) record(r,-r.qty,-r.amount);
  $("#results").innerHTML = `<div class="stats">${metric("Sales",sales.length)}${metric("Discounts",money(sum(sales,"discount")))}
    ${metric("Tax on sales",money(sum(sales,"tax")))}${metric("Collected",money(taken))}${metric("Refunds",money(back))}${metric("Net cash",money(taken-back))}</div>
    <p class="muted">Refunds count on the day they are issued. Net cash includes tax. Tax on sales is before refunds.</p>
    ${table(["Product","Net units","Net cash"],[...totals.values()].sort((a,b)=>b.amount-a.amount).map(r=>[esc(r.name),r.units,money(r.amount)]))}
    <h2 class="space">Returns</h2>${table(["When","Receipt","Item","Qty","Reason","Restock","Refund"],refunds.map(r =>
      [stamp(r.created),button("#"+r.sale,"receipt",r.sale),esc(r.name),r.qty,esc(r.reason),r.restock?"Yes":"No",money(r.amount)]))}`;
}

async function run(task) {
  if (busy) return;
  busy = true;
  notice("");
  if (modal.open) $(".error").textContent = "";
  try { await task(); }
  catch (err) {
    const message = err instanceof TypeError ? "Cannot reach the shop. Check the local Python server." : err.message;
    if (modal.open) $(".error").textContent = message;
    else notice(message);
  } finally { busy = false; }
}

document.addEventListener("click", event => {
  const b = event.target.closest("button[type=button],button[data-view]");
  if (!b) return;
  run(async () => {
    const action = b.dataset.action, id = Number(b.dataset.id);
    if (b.dataset.view) { view = b.dataset.view; await refresh(); return; }
    switch (action) {
      case "close": modal.close(); break;
      case "refresh": await refresh(); break;
      case "logout": await api("logout"); await refresh(); break;
      case "low": view = "Inventory"; render(); $("#onlyLow").checked=true; inventoryRows(); break;
      case "add": case "minus": adjust(id,action==="add"?1:-1); break;
      case "clear": cart.clear(); saleKey=crypto.randomUUID(); register(); break;
      case "exact": $("#payment").elements.paid.value = (totals()/100).toFixed(2); totals(); break;
      case "product": productForm(id); break;
      case "supplier": {
        const s = state.suppliers.find(s=>s.id===id) || {};
        edit(id?"Edit supplier":"Add supplier","supplier",field("Supplier name","name",s.name)+field("Phone or email","contact",s.contact),id);
        break;
      }
      case "cashier": edit("Create cashier","cashier",field("Username","name")+field("Password (10+ characters)","password","","type=password required minlength=10 maxlength=128 autocomplete=new-password")); break;
      case "stock": edit(`Stock · ${product(id).name}`,"stock",
        `<p>On hand: ${product(id).stock}</p><label>Movement<select name="direction"><option value="1">Stock in</option><option value="-1">Stock out</option></select></label>`+
        field("Units","qty",1,"type=number required min=1")+field("Reason or delivery reference","reason"),id,"Record movement"); break;
      case "access": case "archive": case "archiveSupplier":
        await api(action==="access"?"access":"archive",{id,kind:action==="archiveSupplier"?"supplier":"product"});
        await refresh(); break;
      case "receipt": receipt(id); break;
      case "print": window.print(); break;
      case "refund": returnForm(...b.dataset.id.split(":").map(Number)); break;
    }
  });
});

document.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target, data = Object.fromEntries(new FormData(form)), id = Number(form.dataset.id)||null;
  run(async () => {
    let result;
    switch (form.id) {
      case "auth": await api(state.setup?"setup":"login",{...data,sample:!!data.sample}); break;
      case "scan": {
        const code = $("#code").value.trim().toLowerCase();
        const p = active().find(p=>p.code.toLowerCase()===code) || active().find(p=>p.name.toLowerCase()===code);
        if (p) adjust(p.id,1);
        else { notice("No exact match. Check the code or select a product."); $("#code").select(); }
        return;
      }
      case "payment":
        result = await api("checkout",{request:saleKey,percent:Number(data.percent),paid:cents(data.paid),
          items:[...cart].map(([id,qty])=>({id,qty,price:product(id).price}))});
        cart.clear();
        saleKey = crypto.randomUUID();
        break;
      case "product": await api("product",{...data,id,price:cents(data.price),threshold:Number(data.threshold),supplier:Number(data.supplier)||null}); break;
      case "supplier": case "cashier": await api(form.id,{...data,id}); break;
      case "stock": await api("stock",{id,delta:Number(data.direction)*Number(data.qty),reason:data.reason}); break;
      case "refund": result = await api("refund",{sale:Number(form.dataset.sale),product:id,qty:Number(data.qty),
        returned:Number(form.dataset.returned),reason:data.reason,restock:!!data.restock,request:form.dataset.key}); break;
      case "range":
        if (data.from>data.to) throw Error("The end date must be on or after the start date.");
        period = data; reportRows(); return;
    }
    modal.close();
    await refresh();
    if (result?.sale) receipt(result.sale);
    if (result?.amount != null) notice("Refund recorded. Give back " + money(result.amount) + " in cash.");
  });
});
run(refresh);
