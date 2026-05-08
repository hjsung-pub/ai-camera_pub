// 날짜를 YYYY-MM-DD 형식으로 포맷합니다.
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// 날짜를 YYYY-MM-DD HH:mm 형식으로 포맷합니다.
export const formatDateTime = (date: Date): string => {
  const datePart = formatDate(date);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${datePart} ${hours}:${minutes}`;
};

// ISO 문자열을 안전하게 Date로 변환합니다.
export const parseDate = (value: string): Date | null => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};
