export type AuthFormState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

export function toFieldErrors(errors?: string[]) {
  return errors?.map((message) => ({ message }));
}
