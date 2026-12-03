export interface ProductPaginationProps {
    shown: number;
    totalCount: number;
    pageNumber: number;
    totalPages: number;
    onChange: (page: number) => void;
}
