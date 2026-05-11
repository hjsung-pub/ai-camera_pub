// 페이징 관련 유틸리티 함수들

export const calculatePagination = (options) => {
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

export const generatePageNumbers = (currentPage, totalPages, maxVisible = 5) => {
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
