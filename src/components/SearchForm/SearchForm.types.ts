export interface SearchFormProps {
  value: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSubmit: () => Promise<void>;
}
