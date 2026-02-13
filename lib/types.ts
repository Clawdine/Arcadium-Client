export type GenerateRequest = {
  goal?: string;
  notes: string;
  model?: string;
};

export type GenerateResponse =
  | { ok: true; output: string }
  | { ok: false; error: string };
