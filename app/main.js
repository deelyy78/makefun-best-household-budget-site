// HearthBudget router and state.
// Routes: #/ overview, #/budget, #/transactions, #/bills, #/goals, #/insights.
// The ledger from data.js is copied into mutable state once; every edit
// (plan numbers, new transactions, paid bills, goal top-ups) re-renders
// from that state, so all pages stay in agreement.
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { FAMILY, CATEGORIES, TRANSACTIONS, BILLS, GOALS, TREND } from './data.js';
import { overview, budget, transactions, bills, goals, insights, missing } from './views.js';

const state = {
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  trend: TREND.map((m) => ({ ...m })),
};

const app = document.getElementById('app');
let txnFilter = 'All categories';

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\//, '').split('/')[0];
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + page || (page === '' && a.getAttribute('href') === '#/'));
  });
  if (page === '' || page === 'overview') {
    document.title = `HearthBudget — ${FAMILY.name}, ${FAMILY.month}`;
    app.innerHTML = overview(state);
  } else if (page === 'budget') {
    document.title = `Budget — HearthBudget`;
    app.innerHTML = budget(state);
    wireBudget();
  } else if (page === 'transactions') {
    document.title = `Transactions — HearthBudget`;
    app.innerHTML = transactions(state, txnFilter);
    wireTransactions();
  } else if (page === 'bills') {
    document.title = `Bills — HearthBudget`;
    app.innerHTML = bills(state);
    wireBills();
  } else if (page === 'goals') {
    document.title = `Goals — HearthBudget`;
    app.innerHTML = goals(state);
    wireGoals();
  } else if (page === 'insights') {
    document.title = `Insights — HearthBudget`;
    app.innerHTML = insights(state);
  } else {
    document.title = 'Not found — HearthBudget';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireBudget() {
  app.querySelectorAll('.plan-input').forEach((input) => {
    input.addEventListener('change', () => {
      const cat = state.categories.find((c) => c.name === input.dataset.category);
      if (!cat) return;
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      cat.plan = value;
      render();
    });
  });
}

function wireTransactions() {
  const filter = document.getElementById('txn-filter');
  if (filter) {
    filter.addEventListener('change', () => {
      txnFilter = filter.value;
      render();
    });
  }
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.delete);
      state.transactions = state.transactions.filter((t) => t.id !== id);
      render();
    });
  });
  const form = document.getElementById('add-txn');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const nextId = Math.max(0, ...state.transactions.map((t) => t.id)) + 1;
      state.transactions.push({
        id: nextId,
        day: Math.min(30, Math.max(1, Number(data.get('day')) || 26)),
        payee: String(data.get('payee') || 'Untitled').slice(0, 60),
        category: String(data.get('category')),
        member: String(data.get('member')),
        type: String(data.get('type')),
        amount: Math.round(Number(data.get('amount')) * 100) / 100,
      });
      render();
    });
  }
}

function wireBills() {
  app.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = [...state.bills].sort((a, b) => a.dueDay - b.dueDay)[Number(btn.dataset.pay)];
      if (bill) bill.paid = true;
      render();
    });
  });
}

function wireGoals() {
  app.querySelectorAll('[data-goal-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = state.goals[Number(btn.dataset.goalAdd)];
      if (goal) goal.saved = Math.min(goal.target, goal.saved + 50);
      render();
    });
  });
  const form = document.getElementById('add-goal');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const target = Math.max(1, Math.round(Number(data.get('target')) || 0));
      state.goals.push({
        name: String(data.get('name') || 'New goal').slice(0, 40),
        target,
        saved: 0,
        monthly: Math.max(1, Math.round(Number(data.get('monthly')) || 0)),
        finish: '—',
      });
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
