import { JwtPayload } from 'src/modules/auth/jwtPayload.type';

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload;
    }
  }
}
