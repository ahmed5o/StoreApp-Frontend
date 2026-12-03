/**
 * Audit types
 */
export interface AuditLogResponseDto {
    id: number;
    userId: string;
    action: string;
    entityName: string;
    entityId?: string;
    ipAddress?: string;
    createdAt: string;
}