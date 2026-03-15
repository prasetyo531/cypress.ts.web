import { getEnv } from '@core/config/env';
import { UserCredentials } from '@core/types/user';

export interface UserProfile extends UserCredentials {
  role: string;
  displayName: string;
}

export class UserFactory {
  static standard(overrides: Partial<UserProfile> = {}): UserProfile {
    const { username = 'standard_user', password = 'secret_sauce' } = getEnv();

    return {
      username,
      password,
      role: 'standard',
      displayName: 'Standard User',
      ...overrides
    };
  }

  static lockedOut(overrides: Partial<UserProfile> = {}): UserProfile {
    return {
      username: 'locked_out_user',
      password: 'secret_sauce',
      role: 'locked-out',
      displayName: 'Locked Out User',
      ...overrides
    };
  }
}
