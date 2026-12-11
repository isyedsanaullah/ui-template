'use client';

import { useMemo, useRef, useState } from 'react';
import { Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../../icons/HugeIcon';
import MobileBottomBar from '../../layout/MobileBottomBar';
import { ChangeIcon, ConfirmIcon, IconActionButton, SaveDraftIcon } from '../components/ActionIcons';
import GlassSheet from '../components/GlassSheet';
import NumberPad from '../components/NumberPad';
import PopHost from '../components/PopToast';
import { formatDisplayNumber } from '../hooks/numberPadUtils';
import { pop } from '../hooks/pop';
import { scrollFieldIntoView } from '../hooks/useVisibleViewport';

const fmt = (v) => (Number(v) || 0).toLocaleString();
const CUSTOMERS = [
  { id: 'c1', name: 'Alpha Heavy Transport', detail: 'Alpha Logistics', due: 45000 },
  { id: 'c2', name: 'Metro Earthmovers', detail: '0300-5551234', due: 0 },
];
const CATALOG = [
  { id: 'p1', name: 'Hydraulic Pump Valve', detail: 'Hydraulics · 10x14', price: 18500, stock: 24 },
  { id: 'p2', name: 'Track Link Pin', detail: 'Undercarriage · CAT-320', price: 4200, stock: 5 },
];

/**
 * MobileCreateOrderPageExample — Dedicated Phone Create Order/Sale Flow (< 768px).
 * Features: top customer picker, 3D "+ Product" modal (Catalog / Custom + NumberPad),
 * Cash/Online keys, and docked Grand Total + Paid Amount NumberPad + Confirm Tick (no Order Summary).
 */
export default function MobileCreateOrderPageExample({ isOnline = true, onNavigate }) {
  const [customerSearch, setCustomerSearch] = useState('');
  const [customer, setCustomer] = useState(null);
  const [items, setItems] = useState([]);
  const [addOpen, setAddOpen] = useState(false);

  const [method, setMethod] = useState('Cash');
  const [paid, setPaid] = useState('0');
  const [padOpen, setPadOpen] = useState(false);
  const paidRef = useRef(null);

  // Add item GlassSheet state
  const [mode, setMode] = useState('catalog');
  const [picked, setPicked] = useState(null);
  const [itemPrice, setItemPrice] = useState('');
  const [itemQty, setItemQty] = useState('1');
  const [customName, setCustomName] = useState('');
  const [sheetPad, setSheetPad] = useState(null);

  const filteredCust = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    return q ? CUSTOMERS.filter((c) => c.name.toLowerCase().includes(q)) : CUSTOMERS;
  }, [customerSearch]);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleAddConfirm = () => {
    if (mode === 'catalog' && picked) {
      setItems((prev) => [...prev, { id: `${picked.id}-${Date.now()}`, name: picked.name, price: Number(itemPrice) || picked.price, qty: Math.max(1, Number(itemQty) || 1) }]);
    } else if (mode === 'custom' && customName.trim()) {
      setItems((prev) => [...prev, { id: `custom-${Date.now()}`, name: customName.trim(), custom: true, price: Number(itemPrice) || 0, qty: Math.max(1, Number(itemQty) || 1) }]);
    } else {
      pop.error('Complete item details');
      return;
    }
    setPicked(null);
    setCustomName('');
    setItemPrice('');
    setItemQty('1');
    setSheetPad(null);
    setAddOpen(false);
  };

  const handleSubmit = () => {
    if (!customer) {
      pop.error('Select a customer');
      return;
    }
    if (!items.length) {
      pop.error('Add at least one item');
      return;
    }
    setPadOpen(false);
    if (isOnline) pop.added('Order created');
    else pop.draft('Saved as draft');
    onNavigate?.('/sales');
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))]">
      <header className="px-3 h-16 flex items-center justify-between">
        <h1 className="text-h6 font-bold text-t-primary">Create Sale</h1>
      </header>

      <main className={`px-3 space-y-4 ${padOpen ? 'pb-80' : 'pb-6'}`}>
        {/* Top customer picker */}
        {customer ? (
          <div className="kf-field kf-row bg-b-surface2">
            <div className="min-w-0 flex-1">
              <span className="block text-[17px] font-extrabold text-t-primary truncate">{customer.name}</span>
              <span className="block text-[13px] font-bold text-[#a9581a] dark:text-[#fbbf24]">
                {customer.due > 0 ? `Due PKR ${fmt(customer.due)}` : 'Clear'}
              </span>
            </div>
            <IconActionButton label="Change customer" variant="neutral" icon={<ChangeIcon />} onClick={() => setCustomer(null)} className="!min-h-11 !min-w-11 !px-3" />
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="kf-field ksearch bg-b-surface2">
              <HugeIcon icon={Search01Icon} size={19} className="shrink-0 text-t-secondary" />
              <input
                type="text"
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                placeholder="Search customer"
                aria-label="Search customer"
                className="h-11 w-full bg-transparent text-[16px] font-bold text-t-primary placeholder:text-t-tertiary outline-none"
              />
              {customerSearch ? (
                <button type="button" onClick={() => setCustomerSearch('')} aria-label="Clear search" className="size-11 grid place-items-center text-t-secondary">
                  <HugeIcon icon={Cancel01Icon} size={17} tone="inherit" />
                </button>
              ) : null}
            </div>
            {filteredCust.map((c) => (
              <button key={c.id} type="button" onClick={() => setCustomer(c)} className="kcalm-row bg-b-surface2 w-full text-left flex items-center justify-between gap-3 cursor-pointer">
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-t-primary truncate">{c.name}</span>
                  <span className="block text-[12px] text-t-secondary truncate">{c.detail}</span>
                </span>
                <span className="text-[13px] font-bold tabular-nums text-[#a9581a] dark:text-[#fbbf24]">
                  {c.due > 0 ? `PKR ${fmt(c.due)}` : 'Clear'}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* 3D "+ Product" button + compact line items */}
        <button type="button" onClick={() => setAddOpen(true)} className="kf-key ksale-add w-full flex items-center justify-center gap-2 cursor-pointer">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="ksale-plus">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="text-[17px] font-extrabold">Product</span>
        </button>

        {items.map((it) => (
          <div key={it.id} className="kcalm-row ksale-line bg-b-surface2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[15px] font-bold text-t-primary truncate">{it.name}</span>
              <span className="text-[15px] font-extrabold tabular-nums">PKR {fmt(it.price * it.qty)}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="flex-1 text-[13px] font-semibold text-t-secondary tabular-nums">{fmt(it.price)} × {it.qty}</span>
              <button type="button" onClick={() => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))} className="kmini size-11 grid place-items-center bg-b-surface1 font-extrabold">−</button>
              <span className="w-8 text-center font-extrabold tabular-nums">{it.qty}</span>
              <button type="button" onClick={() => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, qty: x.qty + 1 } : x)))} className="kmini size-11 grid place-items-center bg-b-surface1 font-extrabold">+</button>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))} className="kmini size-11 grid place-items-center bg-b-surface1 text-[#dc2626] font-extrabold ml-2">×</button>
            </div>
          </div>
        ))}

        {/* Method & Paid Amount */}
        <div className="grid grid-cols-2 gap-3">
          {['Cash', 'Online'].map((m) => (
            <button key={m} type="button" aria-pressed={method === m} onClick={() => setMethod(m)} className={`kf-key cursor-pointer ${method === m ? 'kf-on' : 'bg-b-surface2 text-t-primary'}`}>
              {m}
            </button>
          ))}
        </div>

        <div
          ref={paidRef}
          data-numpad-field="true"
          onClick={() => {
            setPadOpen(true);
            scrollFieldIntoView(paidRef.current);
          }}
          className={`kf-field bg-b-surface2 cursor-pointer ${padOpen ? 'kf-active' : ''}`}
        >
          <span className="block text-caption text-t-secondary">Paid amount (PKR)</span>
          <input type="text" inputMode="none" readOnly value={formatDisplayNumber(paid || '0')} className="mt-1 w-full bg-transparent text-[24px] font-extrabold tabular-nums text-t-primary outline-none" />
        </div>

        {/* Docked Grand Total + Submit Tick + NumberPad */}
        <div data-sale-submit="true" className={`ksale-dock ${padOpen ? 'is-pad' : ''}`}>
          <div className="kf-field kf-row bg-b-surface2">
            <div>
              <span className="block text-caption text-t-secondary">Grand Total</span>
              <span className="block text-[24px] font-extrabold tabular-nums text-t-primary">PKR {fmt(total)}</span>
            </div>
            <IconActionButton
              label={isOnline ? 'Create sale' : 'Save draft'}
              variant={isOnline ? 'primary' : 'draft'}
              icon={isOnline ? <ConfirmIcon /> : <SaveDraftIcon />}
              onClick={handleSubmit}
              className="!min-w-[84px]"
            />
          </div>
          {padOpen ? <NumberPad open value={paid} decimals={2} onChange={(v) => setPaid(v || '0')} onDone={() => setPadOpen(false)} /> : null}
        </div>
      </main>

      {addOpen ? (
        <GlassSheet
          title="Add Product"
          manageHistory={false}
          onClose={() => {
            setAddOpen(false);
            setSheetPad(null);
          }}
          subheader={
            <div className="grid grid-cols-2 gap-2.5">
              {['catalog', 'custom'].map((tab) => (
                <button key={tab} type="button" onClick={() => { setMode(tab); setPicked(null); setSheetPad(null); }} className={`kf-key !min-h-11 capitalize cursor-pointer ${mode === tab ? 'kf-on' : 'bg-b-surface2 text-t-primary'}`}>
                  {tab}
                </button>
              ))}
            </div>
          }
          footer={mode === 'custom' || picked ? <IconActionButton label="Add item" variant="primary" icon={<ConfirmIcon />} onClick={handleAddConfirm} className="flex-1" /> : null}
          dock={sheetPad ? <NumberPad open value={sheetPad === 'price' ? itemPrice : itemQty} decimals={sheetPad === 'qty' ? 0 : 2} onChange={(v) => (sheetPad === 'price' ? setItemPrice(v) : setItemQty(v))} onDone={() => setSheetPad(null)} /> : null}
        >
          {mode === 'catalog' && !picked ? (
            <div className="space-y-2">
              {CATALOG.map((p) => (
                <button key={p.id} type="button" onClick={() => { setPicked(p); setItemPrice(String(p.price)); setItemQty('1'); }} className="kcalm-row bg-b-surface2 w-full text-left flex items-center justify-between gap-3 cursor-pointer">
                  <span>
                    <span className="block text-[15px] font-bold text-t-primary">{p.name}</span>
                    <span className="block text-[12px] text-t-secondary">{p.detail}</span>
                  </span>
                  <span className="text-[13px] font-bold text-[#0f6b4f] dark:text-[#34d399]">{p.stock}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {mode === 'custom' ? (
                <div className="kf-field bg-b-surface2">
                  <span className="block text-caption text-t-secondary">Item name</span>
                  <input type="text" value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="Item name" className="mt-1 w-full bg-transparent text-[17px] font-bold outline-none" />
                </div>
              ) : (
                <div className="kf-field bg-b-surface2">
                  <span className="block text-caption text-t-secondary">Selected</span>
                  <span className="block mt-1 text-[17px] font-extrabold">{picked?.name}</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div onClick={() => setSheetPad('price')} className={`kf-field bg-b-surface2 cursor-pointer ${sheetPad === 'price' ? 'kf-active' : ''}`}>
                  <span className="block text-caption text-t-secondary">Sale price</span>
                  <input type="text" inputMode="none" readOnly value={formatDisplayNumber(itemPrice)} className="mt-1 w-full bg-transparent text-[20px] font-extrabold tabular-nums outline-none" />
                </div>
                <div onClick={() => setSheetPad('qty')} className={`kf-field bg-b-surface2 cursor-pointer ${sheetPad === 'qty' ? 'kf-active' : ''}`}>
                  <span className="block text-caption text-t-secondary">Qty</span>
                  <input type="text" inputMode="none" readOnly value={formatDisplayNumber(itemQty)} className="mt-1 w-full bg-transparent text-[20px] font-extrabold tabular-nums outline-none" />
                </div>
              </div>
            </div>
          )}
        </GlassSheet>
      ) : null}

      <MobileBottomBar activePath="/sales/new" onNavigate={onNavigate} onOpenSearch={() => onNavigate?.('/search')} onToggleNotifs={() => onNavigate?.('/notifications')} onToggleProfile={() => onNavigate?.('/profile')} />
      <PopHost />
    </div>
  );
}
