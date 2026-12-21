export function Example({
  title,
  steps,
  figure,
  hideSolution = false,
}: {
  title: string;
  steps: string[];
  figure?: string;
  hideSolution?: boolean;
}) {
  const prompt = (
    <>
      {figure && (
        <figure>
          <div
            aria-hidden="true"
            className="grid max-w-56 grid-cols-3 gap-2 text-center text-2xl"
          >
            {figure.split(" ").map((x, i) => (
              <span className="rounded-lg bg-blue-50 p-2" key={i}>
                {x}
              </span>
            ))}
          </div>
          <figcaption>{steps[0]}</figcaption>
        </figure>
      )}
      {!figure && <p>{steps[0]}</p>}
    </>
  );
  return (
    <>
      {hideSolution && prompt}
      <details
        open={!hideSolution}
        className="my-4 rounded-2xl border bg-white p-5 leading-8"
      >
        <summary className="cursor-pointer font-semibold">{title}</summary>
        {!hideSolution && prompt}
        {steps.slice(1).map((step) => (
          <p key={step}>{step}</p>
        ))}
      </details>
    </>
  );
}
