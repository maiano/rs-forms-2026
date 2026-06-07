import type { InputHTMLAttributes, Ref } from 'react';
import { Input } from '@/shared/ui';

interface CountryDatalistProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'name' | 'defaultValue'> {
  id: string;
  name: string;
  countries: string[];
  defaultValue?: string;
  inputRef?: Ref<HTMLInputElement>;
}

export function CountryDatalist({
  id,
  name,
  countries,
  defaultValue,
  inputRef,
  ...props
}: CountryDatalistProps) {
  return (
    <>
      <Input
        id={id}
        name={name}
        list={`${id}-list`}
        defaultValue={defaultValue}
        ref={inputRef}
        {...props}
      />
      <datalist id={`${id}-list`}>
        {countries.map((country) => (
          <option key={country} value={country} />
        ))}
      </datalist>
    </>
  );
}
