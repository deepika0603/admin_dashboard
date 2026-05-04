import { Button } from './Button';

type SuccessModalProps = {
  open: boolean;
  onOk: () => void;
};

export function SuccessModal({ open, onOk }: SuccessModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4">
      <section className="w-full max-w-md rounded-2xl border border-white/80 bg-white p-8 text-center shadow-soft" role="dialog" aria-modal="true">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">
          ✓
        </div>
        <h2 className="mt-5 text-2xl font-extrabold text-slate-900">Event submitted successfully</h2>
        <p className="mt-3 text-base font-medium leading-7 text-slate-600">
          Your examination event has been created and submitted. You can now return to the dashboard.
        </p>
        <Button className="mt-7 w-full" onClick={onOk}>
          OK
        </Button>
      </section>
    </div>
  );
}
