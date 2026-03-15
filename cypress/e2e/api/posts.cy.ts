import { HttpStatus } from '@core/enums/http-status';
import { apiClient } from '@core/utils/api-client';

interface LoginPageResponse {
  body: string;
}

describe('Application Availability Suite', () => {
  it('serves the Sauce Demo login page', () => {
    apiClient.request<LoginPageResponse>({ url: '/' }).then((response) => {
      expect(response.status).to.eq(HttpStatus.OK);
      expect(response.body).to.contain('Swag Labs');
      expect(response.body).to.contain('data-test="login-button"');
    });
  });
});
