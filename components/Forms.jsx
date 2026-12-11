'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Tick02Icon,
  ArrowDown01Icon,
  Mail01Icon,
  Building03Icon,
  Globe02Icon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';
import { getAppPortalRoot } from '../theme/ThemeProvider';
import { Button } from './Buttons';

/**
 * Pill Input / Textarea Field
 */
export function Field({
  label,
  innerLabel,
  textarea = false,
  icon,
  validated = false,
  error,
  helperText,
  required,
  className = '',
  ...props
}) {
  return (
    <div className={`${innerLabel ? 'pt-1.5' : ''} ${className}`}>
      {label && !innerLabel && (
        <label className="flex items-center mb-2 text-button text-t-primary">
          <span>
            {label}
            {required && <span className="text-[#DC2626] ml-0.5">*</span>}
          </span>
        </label>
      )}
      <div className="relative">
        {innerLabel && !label && (
          <span className="absolute -top-2.5 left-5 z-2 px-1.5 bg-b-surface2 text-caption text-t-secondary pointer-events-none">
            {innerLabel}
          </span>
        )}
        {icon && !textarea && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
            <HugeIcon icon={icon} size={18} />
          </span>
        )}
        {textarea ? (
          <textarea
            required={required}
            className={`w-full min-h-26 px-4.5 py-3.5 bg-b-surface2 border rounded-3xl text-body-2 text-t-primary outline-none transition-all resize-y hover:border-s-highlight focus:border-s-focus focus:shadow-input-typing placeholder:text-t-tertiary ${
              error ? 'border-[#DC2626]' : 'border-s-stroke2'
            }`}
            {...props}
          />
        ) : (
          <input
            required={required}
            className={`w-full h-12 px-4.5 bg-b-surface2 border rounded-full text-body-2 text-t-primary outline-none transition-all hover:border-s-highlight focus:border-s-focus focus:shadow-input-typing placeholder:text-t-tertiary ${
              error ? 'border-[#DC2626]' : 'border-s-stroke2'
            } ${icon ? 'pl-11' : ''} ${validated ? 'pr-11' : ''}`}
            {...props}
          />
        )}
        {validated && (
          <span className="absolute top-1/2 right-4 -translate-y-1/2">
            <HugeIcon icon={Tick02Icon} size={18} tone="success" />
          </span>
        )}
      </div>
      {error && <p className="mt-1.5 text-caption text-[#DC2626] dark:text-[#F87171]">{error}</p>}
      {!error && helperText && <p className="mt-1.5 text-caption text-t-secondary">{helperText}</p>}
    </div>
  );
}

/**
 * Portaled Custom Select Dropdown
 */
export function Select({ label, value, onChange, options = [], placeholder = 'Select option...', className = '' }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 180 });
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      if (!btnRef.current) return;
      const r = btnRef.current.getBoundingClientRect();
      setCoords({ top: r.bottom + 6, left: r.left, width: r.width });
    };
    update();
    const onOutside = (e) => {
      if (btnRef.current && !btnRef.current.contains(e.target) && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('resize', update);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('resize', update);
    };
  }, [open]);

  const selectedOpt = options.find((o) => (typeof o === 'object' ? o.id === value : o === value));
  const displayLabel = selectedOpt ? (typeof selectedOpt === 'object' ? selectedOpt.name : selectedOpt) : null;
  const portalRoot = typeof document !== 'undefined' ? getAppPortalRoot() : null;

  return (
    <div className={`relative ${className}`}>
      {label && <label className="flex items-center mb-2 text-button text-t-primary">{label}</label>}
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex justify-between items-center w-full h-12 pl-4.5 pr-3.5 border rounded-3xl text-body-2 transition-all cursor-pointer ${
          open ? 'bg-b-surface2 border-s-focus shadow-widget' : 'bg-b-surface2 border-s-stroke2 hover:border-s-highlight'
        }`}
      >
        <span className={displayLabel ? 'text-t-primary truncate' : 'text-t-tertiary truncate'}>
          {displayLabel || placeholder}
        </span>
        <HugeIcon icon={ArrowDown01Icon} size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && portalRoot &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            style={{ position: 'fixed', top: `${coords.top}px`, left: `${coords.left}px`, width: `${coords.width}px` }}
            className="z-[125] max-h-64 overflow-y-auto p-2 rounded-[1.25rem] bg-b-surface2 border border-s-subtle shadow-dropdown animate-slide-up"
          >
            {options.map((opt) => {
              const id = typeof opt === 'object' ? opt.id : opt;
              const name = typeof opt === 'object' ? opt.name : opt;
              const isSelected = id === value;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onChange?.(id);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-left text-body-2 cursor-pointer ${
                    isSelected ? 'bg-b-highlight text-t-primary font-semibold' : 'text-t-secondary hover:bg-b-highlight/60 hover:text-t-primary'
                  }`}
                >
                  <span className="truncate">{name}</span>
                  {isSelected && <span className="size-2 rounded-full" style={{ background: 'var(--accent, var(--primary-01))' }} />}
                </button>
              );
            })}
          </div>,
          portalRoot
        )}
    </div>
  );
}

/**
 * Checkbox Control
 */
export function Checkbox({ checked = false, onChange, label, ariaLabel }) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={ariaLabel || label}
        onClick={() => onChange?.(!checked)}
        className={`flex items-center justify-center size-5 rounded-md border transition-all cursor-pointer ${
          checked
            ? 'bg-[var(--accent,var(--primary-01))] border-[var(--accent,var(--primary-01))] text-[var(--accent-fg,#fff)]'
            : 'bg-b-surface2 border-s-stroke2 hover:border-s-highlight'
        }`}
      >
        {checked && <HugeIcon icon={Tick02Icon} size={13} tone="inherit" className="!text-current" />}
      </button>
      {label && <span className="text-body-2 text-t-primary">{label}</span>}
    </label>
  );
}

/**
 * Toggle Switch Control
 */
export function Switch({ checked = false, onChange, label }) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange?.(!checked)}
        className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer p-1 ${
          checked ? 'bg-[var(--accent,var(--primary-01))]' : 'bg-b-depth2 border border-s-stroke2'
        }`}
      >
        <span
          className={`block size-5 rounded-full bg-white shadow-widget transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      {label && <span className="text-body-2 text-t-primary font-medium">{label}</span>}
    </label>
  );
}

/**
 * Sample Multi-Field Form Card
 */
export function SampleFormCard() {
  const [name, setName] = useState('Northstar Institute');
  const [email, setEmail] = useState('admin@northstar.edu');
  const [website, setWebsite] = useState('https://northstar.edu');
  const [plan, setPlan] = useState('standard');
  const [autoRenew, setAutoRenew] = useState(true);
  const [notify, setNotify] = useState(true);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="card p-6 max-md:p-4 space-y-5"
    >
      <div>
        <h3 className="text-h6 text-t-primary">Workspace Configuration Form</h3>
        <p className="text-caption text-t-secondary mt-0.5">
          Standard pill inputs, portaled selects, switches, and validation indicators
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Organization Name" required icon={Building03Icon} value={name} onChange={(e) => setName(e.target.value)} validated={name.length > 2} />
        <Field label="Official Email" required type="email" icon={Mail01Icon} value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Portal Website" icon={Globe02Icon} value={website} onChange={(e) => setWebsite(e.target.value)} />
        <Select
          label="Subscription Tier"
          value={plan}
          onChange={setPlan}
          options={[
            { id: 'starter', name: 'Starter Tier' },
            { id: 'standard', name: 'Standard Tier' },
            { id: 'premium', name: 'Premium Tier' },
          ]}
        />
      </div>

      <Field label="Notes" textarea placeholder="Add administrative notes or provisioning instructions..." />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-s-subtle">
        <div className="flex flex-wrap items-center gap-6">
          <Switch checked={autoRenew} onChange={setAutoRenew} label="Auto-renew subscription" />
          <Checkbox checked={notify} onChange={setNotify} label="Send email confirmation" />
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="stroke">Cancel</Button>
          <Button type="submit" variant="primary">Save Changes</Button>
        </div>
      </div>
    </form>
  );
}

