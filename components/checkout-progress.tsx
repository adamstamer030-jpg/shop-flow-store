const steps = ['Cart', 'Address', 'Payment', 'Done'];

export function CheckoutProgress({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 px-2 mb-6">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-1">
            <div className={`step-dot ${i < current ? 'done' : i === current ? 'active' : ''}`}>
              {i < current ? '✓' : i + 1}
            </div>
            <span className={`text-[10px] font-medium ${i <= current ? 'text-[#111]' : 'text-[#999]'}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`step-line mb-4 ${i < current ? 'done' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}
