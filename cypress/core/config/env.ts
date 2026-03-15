export interface FrameworkEnv {
  environment: string;
  baseUrl: string;
  apiUrl: string;
  username?: string;
  password?: string;
}

export const getEnv = (): FrameworkEnv => {
  const env = Cypress.env();

  return {
    environment: String(env.environment ?? 'qa'),
    baseUrl: String(env.baseUrl ?? Cypress.config('baseUrl') ?? ''),
    apiUrl: String(env.apiUrl ?? ''),
    username: env.username ? String(env.username) : undefined,
    password: env.password ? String(env.password) : undefined
  };
};
