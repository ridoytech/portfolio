import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { DatabaseService, CollectionName } from './database.service';
import { AuthService } from './auth.service';
import { AdminGuard } from './auth.guard';

const ALLOWED_COLLECTIONS = new Set<CollectionName>([
  'hero_stats',
  'projects',
  'impact_metrics',
  'experiences',
  'education',
  'services',
  'approaches',
  'skill_categories',
  'testimonials',
  'blog_posts',
  'research_items',
  'faqs',
  'contact_inquiries',
]);

@Controller('api')
export class PortfolioController {
  constructor(
    private readonly db: DatabaseService,
    private readonly auth: AuthService,
  ) {}

  private assertCollection(name: string): CollectionName {
    const normalized = name.replace(/-/g, '_') as CollectionName;
    if (!ALLOWED_COLLECTIONS.has(normalized)) {
      throw new BadRequestException(`Unknown resource: ${name}`);
    }
    return normalized;
  }

  @Get('health')
  health() {
    return { ok: true, mode: this.db.mode, timestamp: new Date().toISOString() };
  }

  @Get('portfolio')
  getPortfolio() {
    return this.db.getFullPortfolio();
  }

  @Get('settings')
  getSettings() {
    return this.db.getSettings();
  }

  @UseGuards(AdminGuard)
  @Put('settings')
  updateSettings(@Body() body: Record<string, any>) {
    return this.db.updateSettings(body);
  }

  @Post('auth/login')
  login(@Body() body: { email: string; password: string }) {
    return this.auth.login(body.email, body.password);
  }

  @UseGuards(AdminGuard)
  @Get('auth/me')
  me(@Req() req: any) {
    return { user: req.user, mode: this.db.mode };
  }

  @Post('contact')
  async submitContact(@Body() body: { name?: string; email: string; subject?: string; message: string }) {
    if (!body.email || !body.message) {
      throw new BadRequestException('Email and message are required');
    }
    const created = await this.db.create('contact_inquiries', {
      name: body.name || '',
      email: body.email,
      subject: body.subject || 'Portfolio Inquiry',
      message: body.message,
      status: 'new',
    });
    return { ok: true, inquiry: created };
  }

  @UseGuards(AdminGuard)
  @Get('admin/inquiries')
  getInquiries() {
    return this.db.list('contact_inquiries');
  }

  @Get('projects/:slug')
  async getProjectBySlug(@Param('slug') slug: string) {
    const item = await this.db.getBySlug('projects', slug);
    if (!item) throw new NotFoundException('Project not found');
    return item;
  }

  @Get('blog/:slug')
  async getBlogBySlug(@Param('slug') slug: string) {
    const item = await this.db.getBySlug('blog_posts', slug);
    if (!item) throw new NotFoundException('Post not found');
    return item;
  }

  @Get(':collection')
  listCollection(@Param('collection') collection: string) {
    const name = this.assertCollection(collection);
    if (name === 'contact_inquiries') {
      throw new BadRequestException('Use /api/admin/inquiries with authentication');
    }
    return this.db.list(name);
  }

  @UseGuards(AdminGuard)
  @Post(':collection')
  createItem(@Param('collection') collection: string, @Body() body: Record<string, any>) {
    return this.db.create(this.assertCollection(collection), body);
  }

  @UseGuards(AdminGuard)
  @Patch(':collection/:id')
  updateItem(
    @Param('collection') collection: string,
    @Param('id') id: string,
    @Body() body: Record<string, any>,
  ) {
    return this.db.update(this.assertCollection(collection), id, body);
  }

  @UseGuards(AdminGuard)
  @Delete(':collection/:id')
  deleteItem(@Param('collection') collection: string, @Param('id') id: string) {
    return this.db.remove(this.assertCollection(collection), id);
  }
}
