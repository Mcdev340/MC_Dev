import { Reveal } from "./Reveal";

type StepCardsProps = {
  steps: { title: string; text?: string }[];
  /** Nombre de colonnes sur grand écran, selon le nombre d'étapes. */
  columns: 3 | 4;
};

const COLUMNS = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** Étapes numérotées : une carte par étape, le numéro en grand. */
export function StepCards({ steps, columns }: StepCardsProps) {
  return (
    <ol className={`grid gap-4 lg:gap-5 ${COLUMNS[columns]}`}>
      {steps.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 90} className="h-full">
            {/* Numéro à gauche sur téléphone, au-dessus ensuite : la carte reste compacte */}
            <div className="panel panel-hover flex h-full gap-5 p-5 sm:flex-col sm:gap-6 sm:p-6">
              <span
                className="w-9 shrink-0 font-display text-4xl font-bold leading-none tracking-tight text-accent sm:w-auto sm:text-5xl"
                aria-hidden
              >
                {i + 1}
              </span>
              <div className={step.text ? "" : "self-center sm:self-auto"}>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">{step.title}</h3>
                {step.text && <p className="mt-2 leading-relaxed text-slate-600">{step.text}</p>}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
