import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CarModal, type TabKey } from './components/CarModal';
import { Catalog } from './components/Catalog';
import { CompareModal, CompareTray } from './components/Compare';
import { CostLab } from './components/CostLab';
import { FinanceLab } from './components/FinanceLab';
import { Guide } from './components/Guide';
import { Header, Hero, NAV_ITEMS, Verdict } from './components/Hero';
import { Quiz } from './components/Quiz';
import { Sources } from './components/Sources';
import { VersionLab } from './components/VersionLab';
import { RANKED_CARS, getCar } from './data';
import { variantFinanceId } from './financeData';
import type { CarVersion } from './versions';

interface ToastState {
  id: number;
  text: string;
  actionLabel?: string;
  action?: () => void;
}

interface ModalState {
  carId: string;
  tab?: TabKey;
}

function loadList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => RANKED_CARS.some((c) => c.id === id)) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [compareIds, setCompareIds] = useState<string[]>(() => loadList('rango-compare-v1'));
  const [savedIds, setSavedIds] = useState<string[]>(() => loadList('rango-saved-v1'));
  const [modal, setModal] = useState<ModalState | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [financeCarId, setFinanceCarId] = useState('toyota-corolla');
  const [costCarId, setCostCarId] = useState('toyota-corolla');
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('rango-compare-v1', JSON.stringify(compareIds));
    } catch {
      /* ignore */
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('rango-saved-v1', JSON.stringify(savedIds));
    } catch {
      /* ignore */
    }
  }, [savedIds]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 140;
      let current = 'inicio';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= pos) current = item.id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const notify = useCallback((text: string, actionLabel?: string, action?: () => void) => {
    setToast({ id: Date.now(), text, actionLabel, action });
  }, []);

  const openCar = useCallback((id: string, tab?: TabKey) => setModal({ carId: id, tab }), []);
  const openVersions = useCallback((id: string) => setModal({ carId: id, tab: 'versiones' }), []);

  const toggleCompare = useCallback(
    (id: string) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 3) {
          notify('Máximo 3 carros en el comparador. Quita uno para agregar otro.');
          return prev;
        }
        const car = getCar(id);
        if (prev.length === 0) notify(`${car.brand} ${car.model} entró al comparador.`);
        return [...prev, id];
      });
    },
    [notify],
  );

  const removeFromCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      const next = prev.filter((x) => x !== id);
      if (next.length === 0) setCompareOpen(false);
      return next;
    });
  }, []);

  const toggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        const car = getCar(id);
        if (exists) {
          notify(`${car.brand} ${car.model} salió de tu lista.`);
          return prev.filter((x) => x !== id);
        }
        notify(`${car.brand} ${car.model} guardado en tu lista.`, 'Ver mi lista', () => {
          setSavedOnly(true);
          scrollTo('catalogo');
        });
        return [...prev, id];
      });
    },
    [notify, scrollTo],
  );

  const goFinance = useCallback(
    (id: string) => {
      setFinanceCarId(id);
      setModal(null);
      window.setTimeout(() => scrollTo('financiacion'), 60);
      const car = getCar(id);
      notify(`Simulador ajustado para ${car.brand} ${car.model}.`);
    },
    [notify, scrollTo],
  );

  const goFinanceVersion = useCallback(
    (carId: string, version: CarVersion) => {
      const financeId = version.reference ? carId : variantFinanceId(carId, version.id);
      setFinanceCarId(financeId);
      setModal(null);
      window.setTimeout(() => scrollTo('financiacion'), 60);
      const car = getCar(carId);
      notify(`Simulador ajustado para ${car.brand} ${car.model} ${version.name}.`);
    },
    [notify, scrollTo],
  );

  const goCosts = useCallback(
    (id: string) => {
      setCostCarId(id);
      setModal(null);
      window.setTimeout(() => scrollTo('costos'), 60);
      const car = getCar(id);
      notify(`Costo de uso ajustado para ${car.brand} ${car.model}.`);
    },
    [notify, scrollTo],
  );

  const openSaved = useCallback(() => {
    setSavedOnly(true);
    scrollTo('catalogo');
  }, [scrollTo]);

  const compareCars = compareIds.map((id) => getCar(id));
  const modalCar = modal ? getCar(modal.carId) : null;

  return (
    <div className="app">
      <a href="#catalogo" className="skip-link">Saltar al catálogo</a>
      <Header activeSection={activeSection} savedCount={savedIds.length} compareCount={compareIds.length} onNav={scrollTo} onOpenSaved={openSaved} />
      <main>
        <Hero onOpen={openCar} onCompare={toggleCompare} compareIds={compareIds} onNav={scrollTo} />
        <Verdict onOpen={openCar} onNav={scrollTo} />
        <Catalog
          compareIds={compareIds}
          savedIds={savedIds}
          savedOnly={savedOnly}
          setSavedOnly={setSavedOnly}
          onOpen={openCar}
          onOpenVersions={openVersions}
          onToggleCompare={toggleCompare}
          onToggleSave={toggleSave}
          onNav={scrollTo}
        />
        <VersionLab onOpen={(id) => openCar(id)} onSimulate={goFinanceVersion} />
        <Quiz compareIds={compareIds} onOpen={openCar} onCompare={toggleCompare} />
        <FinanceLab carId={financeCarId} setCarId={setFinanceCarId} />
        <CostLab carId={costCarId} setCarId={setCostCarId} onOpen={openCar} onGoFinance={goFinance} />
        <Guide />
        <Sources onNav={scrollTo} />
      </main>

      <CompareTray
        cars={compareCars}
        onOpenCompare={() => setCompareOpen(true)}
        onRemove={removeFromCompare}
        onClear={() => setCompareIds([])}
        onOpenCar={openCar}
      />

      {modalCar && modal && (
        <CarModal
          key={`${modal.carId}-${modal.tab ?? 'resumen'}`}
          car={modalCar}
          compareIds={compareIds}
          saved={savedIds.includes(modalCar.id)}
          initialTab={modal.tab}
          onClose={() => setModal(null)}
          onToggleCompare={toggleCompare}
          onToggleSave={toggleSave}
          onGoFinance={goFinance}
          onGoFinanceVersion={goFinanceVersion}
          onGoCosts={goCosts}
        />
      )}

      {compareOpen && compareIds.length > 0 && (
        <CompareModal
          ids={compareIds}
          onClose={() => setCompareOpen(false)}
          onRemove={removeFromCompare}
          onAdd={(id) => toggleCompare(id)}
          onClear={() => {
            setCompareIds([]);
            setCompareOpen(false);
          }}
          onOpenCar={(id) => {
            setCompareOpen(false);
            setModal({ carId: id });
          }}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite" style={{ bottom: compareIds.length > 0 ? 108 : 28 }}>
          <CheckCircle2 size={18} />
          <span>{toast.text}</span>
          {toast.action && toast.actionLabel && (
            <button
              onClick={() => {
                toast.action?.();
                setToast(null);
              }}
            >
              {toast.actionLabel}
            </button>
          )}
          <button className="toast-close" onClick={() => setToast(null)} aria-label="Cerrar aviso">
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
