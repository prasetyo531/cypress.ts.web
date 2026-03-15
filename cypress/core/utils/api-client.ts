import { getEnv } from '@core/config/env';

interface ApiRequestOptions {
  method?: Cypress.HttpMethod;
  url: string;
  body?: unknown;
  headers?: Record<string, string>;
}

export class ApiClient {
  request<TResponse>({
    method = 'GET',
    url,
    body,
    headers = {}
  }: ApiRequestOptions): Cypress.Chainable<Cypress.Response<TResponse>> {
    const { apiUrl } = getEnv();

    return cy.request<TResponse>({
      method,
      url: `${apiUrl}${url}`,
      body,
      headers,
      failOnStatusCode: false
    });
  }
}

export const apiClient = new ApiClient();
