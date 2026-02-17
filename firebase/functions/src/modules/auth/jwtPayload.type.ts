export interface JwtPayload {
  uid: string;
  email: string;
  name?: string;
  picture?: string;
  email_verified: boolean;
  auth_time: number;
  firebase: {
    sign_in_provider: string;
    identities: {
      [key: string]: string[];
    };
  };
  aud: string;
  iss: string;
  iat: number;
  exp: number;
}
