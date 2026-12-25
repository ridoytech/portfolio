import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  private readonly secret = process.env.JWT_SECRET || 'irfan-portfolio-dev-secret-change-in-prod';
  private readonly adminEmail = (process.env.ADMIN_EMAIL || 'admin@irfanhasan.xyz').toLowerCase();
  private readonly adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  sign(payload: Record<string, any>): string {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const body = Buffer.from(
      JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 }),
    ).toString('base64url');
    const sig = crypto.createHmac('sha256', this.secret).update(`${header}.${body}`).digest('base64url');
    return `${header}.${body}.${sig}`;
  }

  verify(token: string): Record<string, any> {
    if (!token) throw new UnauthorizedException('Missing authentication token');
    const parts = token.split('.');
    if (parts.length !== 3) throw new UnauthorizedException('Invalid token format');
    const [header, body, sig] = parts;
    const expected = crypto.createHmac('sha256', this.secret).update(`${header}.${body}`).digest('base64url');
    if (sig !== expected) throw new UnauthorizedException('Invalid token signature');
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8'));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException('Token expired');
    }
    return payload;
  }

  login(email: string, password: string) {
    if (!email || !password) {
      throw new UnauthorizedException('Email and password are required');
    }
    if (email.toLowerCase() !== this.adminEmail || password !== this.adminPassword) {
      throw new UnauthorizedException('Invalid admin credentials');
    }
    const token = this.sign({ sub: 'admin-1', email: this.adminEmail, name: 'Irfan Hasan', role: 'admin' });
    return {
      token,
      user: { email: this.adminEmail, name: 'Irfan Hasan', role: 'admin' },
    };
  }
}
