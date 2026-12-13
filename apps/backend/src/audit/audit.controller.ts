import {
  BadRequestException,
  Controller,
  Get,
  Query,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import {
  auditLogListQuerySchema,
  type SessionUser,
} from '@nodedr-restaurant/types';
import { Auth } from '../common/decorators/auth.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AuditService } from './audit.service';

@ApiTags('audit-logs')
@Controller('v1/audit-logs')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Auth('audit_log.view')
  @Get()
  async list(
    @CurrentUser() user: SessionUser,
    @Query() query: Record<string, string>,
  ) {
    const result = auditLogListQuerySchema.safeParse(query);
    if (!result.success) {
      throw new BadRequestException({
        message: 'Validation failed',
        issues: result.error.issues,
      });
    }
    return this.auditService.list(user.restaurantId, result.data);
  }

  @Auth('audit_log.view')
  @Get('entities')
  async entities(@CurrentUser() user: SessionUser) {
    return this.auditService.listEntities(user.restaurantId);
  }

  // Read-only export of the trail. There is deliberately no update or delete
  // route for audit entries anywhere, and the database refuses both as well.
  @Auth('audit_log.view', 'data.export')
  @Get('export')
  async export(
    @CurrentUser() user: SessionUser,
    @Query() query: Record<string, string>,
    @Res() res: Response,
  ) {
    const result = auditLogListQuerySchema.safeParse(query);
    if (!result.success) {
      throw new BadRequestException({
        message: 'Validation failed',
        issues: result.error.issues,
      });
    }
    const rows = await this.auditService.listForExport(
      user.restaurantId,
      result.data,
    );
    await this.auditService.record({
      userId: user.id,
      action: 'audit_log.exported',
      entity: 'AuditLog',
      metadata: { format: 'csv', rows: rows.length, filters: query },
    });
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = ['When', 'Who', 'Action', 'What', 'Reference', 'Details'].join(',');
    const csvRows = rows.map((e) =>
      [
        e.createdAt.toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        e.user?.name ?? 'System',
        e.action,
        e.entity,
        e.entityId ?? '',
        e.metadata == null ? '' : JSON.stringify(e.metadata),
      ]
        .map(escape)
        .join(','),
    );
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="audit-log.csv"');
    res.send([header, ...csvRows].join('\n'));
  }
}
