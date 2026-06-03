interface CountryDatalistProps {
  id: string;
  name: string;
  countries: string[];
  defaultValue?: string;
}

export function CountryDatalist({
  id,
  name,
  countries,
  defaultValue,
}: CountryDatalistProps) {
  return (
    <>
      <input
        id={id}
        name={name}
        list={`${id}-list`}
        defaultValue={defaultValue}
        className="flex h-10 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm outline-none transition focus:ring-1 focus:ring-ring/50 placeholder:text-muted-foreground"
      />
      <datalist id={`${id}-list`}>
        {countries.map((country) => (
          <option key={country} value={country} />
        ))}
      </datalist>
    </>
  );
}
