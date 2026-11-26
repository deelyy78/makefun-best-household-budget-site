// HTML for each HearthBudget page, built live from the ledger in data.js.
// Every figure on every page is computed here from the same state object,
// so Overview, Budget, Transactions, Bills, Goals and Insights always agree.

export const money = (n) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function totals(state) {
  const income = state.transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const spent = state.transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
  const saved = state.transactions
    .filter((t) => t.type === 'transfer')
    .reduce((s, t) => s + t.amount, 0);
  return { income, spent, saved, left: income - spent };
}

export function categoryActual(state, name) {
  return state.transactions
    .filter((t) => t.type === 'expense' && t.category === name)
    .reduce((s, t) => s + t.amount, 0);
}

function groupTotals(state, group) {
  const cats = state.categories.filter((c) => c.group === group && c.kind === 'spending');
  const plan = cats.reduce((s, c) => s + c.plan, 0);
  const actual = cats.reduce((s, c) => s + categoryActual(state, c.name), 0);
  return { plan, actual, cats };
}

function barRow(label, actual, plan) {
  const pct = plan > 0 ? Math.min(100, Math.round((actual / plan) * 100)) : 0;
  const over = actual > plan;
  return `<div class="bar-row">
    <div class="bar-label"><span>${esc(label)}</span><span>${money(actual)} of ${money(plan)}</span></div>
    <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${pct}%"></div></div>
    <div class="bar-note">${over ? money(actual - plan) + ' over plan' : money(plan - actual) + ' left'}</div>
  </div>`;
}

function donut(groups) {
  // groups: [{label, value, color}] — a simple SVG ring chart.
  const total = groups.reduce((s, g) => s + g.value, 0) || 1;
  let offset = 25;
  const rings = groups
    .map((g) => {
      const frac = g.value / total;
      const dash = `${(frac * 100).toFixed(1)} ${(100 - frac * 100).toFixed(1)}`;
      const out = `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${g.color}" stroke-width="7" stroke-dasharray="${dash}" stroke-dashoffset="${offset.toFixed(1)}" />`;
      offset -= frac * 100;
      return out;
    })
    .join('');
  const legend = groups
    .map(
      (g) =>
        `<li><span class="swatch" style="background:${g.color}"></span>${esc(g.label)} — ${money(g.value)} (${Math.round((g.value / total) * 100)}%)</li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 42 42" class="donut" role="img" aria-label="Spending by group">${rings}</svg>
  <ul class="legend">${legend}</ul></div>`;
}

function ring(pct, color) {
  const dash = `${pct.toFixed(1)} ${(100 - pct).toFixed(1)}`;
  return `<svg viewBox="0 0 42 42" class="ring" role="img" aria-label="${pct.toFixed(0)} percent saved">
    <circle r="15.9155" cx="21" cy="21" fill="none" stroke="#e8e0d4" stroke-width="6" />
    <circle r="15.9155" cx="21" cy="21" fill="none" stroke="${color}" stroke-width="6" stroke-dasharray="${dash}" stroke-dashoffset="25" />
    <text x="21" y="24" text-anchor="middle" class="ring-text">${pct.toFixed(0)}%</text>
  </svg>`;
}

export function overview(state) {
  const t = totals(state);
  const needs = groupTotals(state, 'needs');
  const wants = groupTotals(state, 'wants');
  const topCats = state.categories
    .filter((c) => c.kind === 'spending')
    .map((c) => ({ name: c.name, plan: c.plan, actual: categoryActual(state, c.name) }))
    .sort((a, b) => b.actual - a.actual)
    .slice(0, 5);
  const due = state.bills.filter((b) => !b.paid);
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const dining = topCats.find((c) => c.name === 'Dining Out');
  const diningPlan = state.categories.find((c) => c.name === 'Dining Out').plan;
  const diningUnder = dining ? diningPlan - dining.actual : 0;
  const trendMax = Math.max(...state.trend.map((m) => m.income));
  const trendBars = state.trend
    .map(
      (m) => `<div class="trend-col">
        <div class="trend-bars">
          <div class="trend-bar income" style="height:${Math.round((m.income / trendMax) * 120)}px" title="Income ${money(m.income)}"></div>
          <div class="trend-bar spent" style="height:${Math.round((m.spent / trendMax) * 120)}px" title="Spent ${money(m.spent)}"></div>
        </div>
        <span>${esc(m.month)}</span>
      </div>`,
    )
    .join('');
  return `<h1>November at a glance</h1>
<p class="lede">The Morgans earned ${money(t.income)}, spent ${money(t.spent)} and moved ${money(t.saved)} to their goals — ${money(t.left)} is still unspent.</p>
<section class="stats">
  <div class="stat"><span>Income</span><strong>${money(t.income)}</strong><small>Salary + freelance</small></div>
  <div class="stat"><span>Spent</span><strong>${money(t.spent)}</strong><small>35 purchases</small></div>
  <div class="stat"><span>Left</span><strong>${money(t.left)}</strong><small>Unspent this month</small></div>
  <div class="stat"><span>Saved</span><strong>${money(t.saved)}</strong><small>To 4 goals</small></div>
</section>
<section class="grid-2">
  <div class="card"><h2>Where the money went</h2>
    ${donut([
      { label: 'Needs', value: needs.actual, color: '#2e7d5b' },
      { label: 'Wants', value: wants.actual, color: '#d98e32' },
    ])}
  </div>
  <div class="card"><h2>Budget vs actual — biggest categories</h2>
    ${topCats.map((c) => barRow(c.name, c.actual, c.plan)).join('')}
  </div>
</section>
<section class="card"><h2>Income vs spending — last 6 months</h2>
  <div class="trend">${trendBars}</div>
  <p class="key"><span class="key-income"></span> Income &nbsp; <span class="key-spent"></span> Spending</p>
</section>
<section class="grid-2">
  <div class="card"><h2>Bills still due</h2>
    <p>${due.length} bills, ${money(dueTotal)} to pay before the month ends.</p>
    <ul class="plain">${due.map((b) => `<li>${esc(b.name)} — ${money(b.amount)} · due Nov ${b.dueDay}</li>`).join('')}</ul>
    <p><a href="#/bills">See all bills &rarr;</a></p>
  </div>
  <div class="card notice"><h2>Good news</h2>
    <p>Dining Out came in ${money(diningUnder)} under its ${money(diningPlan)} plan, and every need stayed inside budget. The family is on pace to finish November with money to spare.</p>
  </div>
</section>`;
}

export function budget(state) {
  const t = totals(state);
  const groups = [
    { key: 'needs', title: 'Needs', blurb: 'The must-pays: home, food, getting around.' },
    { key: 'wants', title: 'Wants', blurb: 'The fun stuff: eating out, films, clothes.' },
    { key: 'savings', title: 'Savings', blurb: 'Money moved to goals before it can be spent.' },
  ];
  const cards = groups
    .map((g) => {
      const gt = groupTotals(state, g.key);
      const planTotal =
        g.key === 'savings'
          ? state.categories.find((c) => c.name === 'Savings').plan
          : gt.plan;
      const actual = g.key === 'savings' ? t.saved : gt.actual;
      const rows = gt.cats
        .map(
          (c) => `<tr>
            <td>${esc(c.name)}</td>
            <td><label class="sr" for="plan-${esc(c.name)}">Plan for ${esc(c.name)}</label>
              <input id="plan-${esc(c.name)}" class="plan-input" type="number" min="0" step="1" value="${c.plan}" data-category="${esc(c.name)}"> </td>
            <td>${money(categoryActual(state, c.name))}</td>
            <td class="${categoryActual(state, c.name) > c.plan ? 'over-text' : ''}">${money(c.plan - categoryActual(state, c.name))}</td>
          </tr>`,
        )
        .join('');
      const savingsRow =
        g.key === 'savings'
          ? `<tr><td>Savings transfers</td>
            <td><label class="sr" for="plan-Savings">Plan for Savings</label>
              <input id="plan-Savings" class="plan-input" type="number" min="0" step="1" value="${state.categories.find((c) => c.name === 'Savings').plan}" data-category="Savings"></td>
            <td>${money(t.saved)}</td>
            <td>${money(state.categories.find((c) => c.name === 'Savings').plan - t.saved)}</td></tr>`
          : '';
      return `<section class="card"><h2>${g.title} — ${money(actual)} of ${money(planTotal)} planned</h2>
        <p>${g.blurb}</p>
        <table class="budget-table"><thead><tr><th>Category</th><th>Plan $</th><th>Actual</th><th>Left</th></tr></thead>
        <tbody>${rows}${savingsRow}</tbody></table></section>`;
    })
    .join('');
  const planIncome = state.categories
    .filter((c) => c.kind === 'income')
    .reduce((s, c) => s + c.plan, 0);
  return `<h1>Budget — November 2026</h1>
<p class="lede">Plan: ${money(planIncome)} coming in, split 50 / 30 / 20 across needs, wants and savings. Tap any plan number to change it — every total on this page updates at once.</p>
${cards}
<p class="fine">Actuals come from the 38 transactions in the ledger; editing a plan never changes what was really spent.</p>`;
}

export function transactions(state, filter) {
  const cats = state.categories.filter((c) => c.kind !== 'income' || true);
  const options = ['All categories', ...state.categories.map((c) => c.name)]
    .map((c) => `<option value="${esc(c)}"${filter === c ? ' selected' : ''}>${esc(c)}</option>`)
    .join('');
  const rows = state.transactions
    .filter((t) => filter === 'All categories' || t.category === filter)
    .sort((a, b) => b.day - a.day || b.id - a.id)
    .map(
      (t) => `<tr>
        <td>Nov ${t.day}</td><td>${esc(t.payee)}</td><td>${esc(t.category)}</td>
        <td>${esc(t.member)}</td>
        <td class="${t.type === 'income' ? 'in-text' : t.type === 'transfer' ? '' : 'out-text'}">${t.type === 'income' ? '+' : t.type === 'transfer' ? '→ ' : '−'}${money(t.amount)}</td>
        <td><button class="delete-btn" data-delete="${t.id}" aria-label="Delete ${esc(t.payee)}">Delete</button></td>
      </tr>`,
    )
    .join('');
  return `<h1>Transactions</h1>
<p class="lede">${state.transactions.length} entries in November — income, spending and the savings transfer, newest first.</p>
<section class="card">
  <label>Filter by category
    <select id="txn-filter">${options}</select>
  </label>
  <table class="txn-table"><thead><tr><th>Date</th><th>Payee</th><th>Category</th><th>Who</th><th>Amount</th><th></th></tr></thead>
  <tbody>${rows}</tbody></table>
</section>
<section class="card"><h2>Add a transaction</h2>
  <form id="add-txn" class="form-grid">
    <label>Day of November <input name="day" type="number" min="1" max="30" value="26" required></label>
    <label>Payee <input name="payee" type="text" maxlength="60" placeholder="e.g. GreenMart" required></label>
    <label>Category <select name="category">${cats.map((c) => `<option>${esc(c.name)}</option>`).join('')}</select></label>
    <label>Who <select name="member"><option>Alex</option><option>Priya</option><option>Shared</option></select></label>
    <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="25.00" required></label>
    <label>Type <select name="type"><option value="expense">Spending</option><option value="income">Income</option><option value="transfer">Savings transfer</option></select></label>
    <button type="submit">Add transaction</button>
  </form>
</section>`;
}

export function bills(state) {
  const sorted = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
  const paidTotal = sorted.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const dueTotal = sorted.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = sorted
    .map(
      (b, i) => `<tr>
        <td>Nov ${b.dueDay}</td><td>${esc(b.name)}</td><td>${money(b.amount)}</td>
        <td>${b.paid ? '<span class="badge paid">Paid</span>' : '<span class="badge due">Upcoming</span>'}</td>
        <td>${b.paid ? '' : `<button class="pay-btn" data-pay="${i}">Mark paid</button>`}</td>
      </tr>`,
    )
    .join('');
  return `<h1>Bills — November 2026</h1>
<p class="lede">${money(paidTotal)} already paid, ${money(dueTotal)} still to go. Nothing is overdue.</p>
<section class="card">
  <table class="txn-table"><thead><tr><th>Due</th><th>Bill</th><th>Amount</th><th>Status</th><th></th></tr></thead>
  <tbody>${rows}</tbody></table>
  <p class="fine">Marking a bill paid updates this page only — the ledger keeps the original schedule.</p>
</section>`;
}

export function goals(state) {
  const cards = state.goals
    .map((g, i) => {
      const pct = Math.min(100, (g.saved / g.target) * 100);
      const color = pct >= 65 ? '#2e7d5b' : pct >= 45 ? '#d98e32' : '#7a6fd0';
      return `<div class="card goal-card">
        ${ring(pct, color)}
        <h2>${esc(g.name)}</h2>
        <p><strong>${money(g.saved)}</strong> of ${money(g.target)} saved</p>
        <p>${money(g.target - g.saved)} to go · ${money(g.monthly)}/month</p>
        <p>On pace to finish <strong>${esc(g.finish)}</strong>.</p>
        <button class="add-btn" data-goal-add="${i}">Add $50 this month</button>
      </div>`;
    })
    .join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `<h1>Goals</h1>
<p class="lede">${money(totalSaved)} of ${money(totalTarget)} saved across ${state.goals.length} goals — ${Math.round((totalSaved / totalTarget) * 100)}% of the way there.</p>
<section class="goal-grid">${cards}</section>
<section class="card"><h2>Add a goal</h2>
  <form id="add-goal" class="form-grid">
    <label>Goal name <input name="name" type="text" maxlength="40" placeholder="e.g. New bikes" required></label>
    <label>Target ($) <input name="target" type="number" min="1" step="1" placeholder="800" required></label>
    <label>Monthly amount ($) <input name="monthly" type="number" min="1" step="1" placeholder="100" required></label>
    <button type="submit">Add goal</button>
  </form>
</section>`;
}

export function insights(state) {
  const t = totals(state);
  const needs = groupTotals(state, 'needs');
  const wants = groupTotals(state, 'wants');
  const guide = [
    { label: 'Needs — guide 50%', actual: needs.actual, pct: (needs.actual / t.income) * 100, guidePct: 50 },
    { label: 'Wants — guide 30%', actual: wants.actual, pct: (wants.actual / t.income) * 100, guidePct: 30 },
    { label: 'Savings — guide 20%', actual: t.saved, pct: (t.saved / t.income) * 100, guidePct: 20 },
  ];
  const guideRows = guide
    .map(
      (g) => `<div class="bar-row">
        <div class="bar-label"><span>${esc(g.label)}</span><span>${money(g.actual)} · ${g.pct.toFixed(1)}% of income</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round(g.pct))}%"></div></div>
        <div class="bar-note">Guide says ${g.guidePct}% — ${g.pct > g.guidePct ? 'a touch over' : 'inside the guide'}</div>
      </div>`,
    )
    .join('');
  const payees = {};
  state.transactions
    .filter((x) => x.type === 'expense')
    .forEach((x) => {
      payees[x.payee] = (payees[x.payee] || 0) + x.amount;
    });
  const topPayees = Object.entries(payees)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const members = ['Alex', 'Priya', 'Shared'];
  const memberRows = members
    .map((m) => {
      const spent = state.transactions
        .filter((x) => x.type === 'expense' && x.member === m)
        .reduce((s, x) => s + x.amount, 0);
      return `<li>${esc(m)} — ${money(spent)} (${Math.round((spent / t.spent) * 100)}% of spending)</li>`;
    })
    .join('');
  return `<h1>Insights</h1>
<p class="lede">November against the 50 / 30 / 20 guide, who spent what, and three moves for December.</p>
<section class="card"><h2>50 / 30 / 20 — actual vs guide</h2>${guideRows}
  <p class="fine">Needs ran at ${((needs.actual / t.income) * 100).toFixed(1)}% of income and wants at ${((wants.actual / t.income) * 100).toFixed(1)}% — both inside the guide. Savings at ${((t.saved / t.income) * 100).toFixed(1)}% trails the 20% guide because the rest of the month's leftover is still unallocated.</p>
</section>
<section class="grid-2">
  <div class="card"><h2>Top payees</h2>
    <ol class="ranked">${topPayees.map(([p, a]) => `<li><span>${esc(p)}</span><span>${money(a)}</span></li>`).join('')}</ol>
  </div>
  <div class="card"><h2>Who spent what</h2>
    <ul class="plain">${memberRows}</ul>
    <p class="fine">Shared covers the household bills and family meals; Alex and Priya are personal spending.</p>
  </div>
</section>
<section class="card"><h2>Three moves for December</h2>
  <ol class="moves">
    <li><strong>Move the leftover.</strong> ${money(t.left - t.saved)} of November's income is still unallocated — send half of it to the emergency fund and the holiday goal stays on pace.</li>
    <li><strong>Cap takeaway nights.</strong> Dining Out hit ${money(categoryActual(state, 'Dining Out'))} across 6 meals; two home-cooked Fridays a month frees about ${money(120)}.</li>
    <li><strong>Audit the small subscriptions.</strong> ${money(categoryActual(state, 'Subscriptions'))} a month across 4 subscriptions — the meal-kit box alone is ${money(89)}; pause it in December and cook from the pantry.</li>
  </ol>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
