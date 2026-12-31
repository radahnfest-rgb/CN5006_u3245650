import React, { useReducer } from 'react';

const initial = { left: null, operator: null, entry: '0', fresh: true };
const operations = {
  '+': (left, right) => left + right,
  '-': (left, right) => left - right,
  '*': (left, right) => left * right,
  '/': (left, right) => left / right
};

function evaluate(state) {
  const result = operations[state.operator](Number(state.left), Number(state.entry));
  if (!Number.isFinite(result)) return state.operator === '/' && Number(state.entry) === 0 ? 'Cannot divide by zero' : 'Result out of range';
  return String(Number(result.toPrecision(14)));
}

function reducer(state, key) {
  if (key === 'Clear') return initial;
  const valid = Number.isFinite(Number(state.entry));

  if (key === '=') {
    if (!state.operator || state.fresh) return state;
    return { ...initial, entry: evaluate(state) };
  }

  if (Object.hasOwn(operations, key)) {
    if (!valid) return state;
    const left = state.operator && !state.fresh ? evaluate(state) : state.entry;
    if (!Number.isFinite(Number(left))) return { ...initial, entry: left };
    return { left, operator: key, entry: left, fresh: true };
  }

  const start = state.fresh || !valid;
  if (key === '.') {
    const entry = start ? '0.' : state.entry.includes('.') ? state.entry : state.entry + '.';
    return { ...state, entry, fresh: false };
  }
  return { ...state, entry: start || state.entry === '0' ? key : state.entry + key, fresh: false };
}

const keys = ['Clear', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];

export default function Calculator() {
  const [state, press] = useReducer(reducer, initial);
  const display = state.operator
    ? `${state.left} ${state.operator}${state.fresh ? '' : ' ' + state.entry}`
    : state.entry;

  return <>
    <h1>Mathematical function calculator</h1>
    <section className="panel calculator" aria-label="Calculator">
      <output aria-live="polite" aria-label="Calculator display">{display}</output>
      <div className="calc-grid">
        {keys.map(key => <button key={key} type="button"
          className={key === 'Clear' ? 'clear' : /^[0-9.]$/.test(key) ? 'digit' : ''}
          onClick={() => press(key)}>{key}</button>)}
      </div>
    </section>
  </>;
}
