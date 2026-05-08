// 페이징 관련 유틸리티 함수들

export interface PaginationOptions {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface PaginationResult {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  startIndex: number;
  endIndex: number;
}

/**
 * 페이징 정보를 계산합니다.
 */
export const calculatePagination = (options: PaginationOptions): PaginationResult => {
  const { currentPage, totalItems, itemsPerPage } = options;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const safeCurrentPage = Math.max(1, Math.min(currentPage, totalPages));

  return {
    currentPage: safeCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    hasNextPage: safeCurrentPage < totalPages,
    hasPrevPage: safeCurrentPage > 1,
    startIndex: (safeCurrentPage - 1) * itemsPerPage,
    endIndex: Math.min(safeCurrentPage * itemsPerPage, totalItems),
  };
};

/**
 * 페이지 번호 배열을 생성합니다 (1, 2, 3, ..., 10 형태).
 */
export const generatePageNumbers = (
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5
): number[] => {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const half = Math.floor(maxVisible / 2);
  let start = Math.max(1, currentPage - half);
  let end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};