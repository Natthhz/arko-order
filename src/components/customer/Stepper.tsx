export type StepState = "done" | "active" | "pending";

export interface StepperStep {
  title: string;
  description?: string;
  state: StepState;
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function StepIcon({ state }: { state: StepState }) {
  if (state === "done") {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-status-siap text-white">
        <CheckIcon />
      </span>
    );
  }
  if (state === "active") {
    // Lingkaran biru berputar sebagai indikator "loading"
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-status-diproses/10">
        <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-status-diproses/25 border-t-status-diproses motion-reduce:animate-none" />
      </span>
    );
  }
  return (
    <span className="h-7 w-7 rounded-full border-2 border-gray-300 bg-white" />
  );
}

export default function Stepper({ steps }: { steps: StepperStep[] }) {
  return (
    <ol>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <li
            key={step.title}
            className="flex gap-3"
            aria-current={step.state === "active" ? "step" : undefined}
          >
            <div className="flex flex-col items-center">
              <StepIcon state={step.state} />
              {!isLast && (
                <span
                  className={[
                    "mt-1 w-0.5 flex-1",
                    step.state === "done" ? "bg-status-siap" : "bg-gray-200",
                  ].join(" ")}
                />
              )}
            </div>
            <div className={isLast ? "" : "pb-5"}>
              <p
                className={[
                  "text-sm font-semibold",
                  step.state === "pending" ? "text-gray-400" : "text-gray-900",
                ].join(" ")}
              >
                {step.title}
              </p>
              {step.description && (
                <p
                  className={[
                    "text-xs",
                    step.state === "pending" ? "text-gray-400" : "text-gray-500",
                  ].join(" ")}
                >
                  {step.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}