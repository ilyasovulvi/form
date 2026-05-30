export interface FormValues {
  username: string;
  email: string;
  password: string;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export interface SubmitStatus {
  loading: boolean;
  error: string | null;
  success: boolean;
}