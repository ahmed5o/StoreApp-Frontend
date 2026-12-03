import { Button } from '@/shared/components/ui';
import type { ProductPaginationProps } from '@features/products/types';

export function ProductPagination({
    shown,
    totalCount,
    pageNumber,
    totalPages,
    onChange,
}: ProductPaginationProps) {
    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-4 border-t border-outline-variant">
            <p className="text-body-small text-outline">
                Showing {shown} of {totalCount} products
            </p>

            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onChange(Math.max(1, pageNumber - 1))}
                    disabled={pageNumber <= 1}
                >
                    Previous
                </Button>

                <span className="px-2 text-body-medium text-on-surface">
                    Page {pageNumber} of {totalPages}
                </span>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onChange(Math.min(totalPages, pageNumber + 1))}
                    disabled={pageNumber >= totalPages}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}
