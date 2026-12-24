type Props = {
  /** Unique on the page: it groups the radio buttons. */
  id: string;
  legend: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
};

/* The background picker in the corner of a panel. */
export function BackgroundSwitch({ id, legend, options, selected, onSelect }: Props) {
  return (
    <fieldset className="self-end">
      <legend className="sr-only">{legend}</legend>
      <div className="flex rounded-xl bg-white p-1 text-ink ring-1 ring-line">
        {options.map((label, i) => (
          <label
            key={label}
            className="flex min-h-11 cursor-pointer items-center rounded-lg px-4 text-sm font-medium outline-offset-2 outline-ink transition-colors hover:bg-sand has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2"
          >
            <input type="radio" name={id} checked={i === selected} onChange={() => onSelect(i)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
