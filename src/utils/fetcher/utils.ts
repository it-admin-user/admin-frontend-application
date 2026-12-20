interface RestFetchResult<T> {
  data: T | null;
  message: string;
  code: 0 | 1;
  statusCode: number | undefined;
}

export const getRestFinalData = <T>({
  data,
  message,
  code,
  statusCode,
}: {
  data?: T | null;
  message?: string;
  code?: 0 | 1;
  statusCode?: number;
}): RestFetchResult<T> => {
  return {
    data: data ?? null,
    message: message || "",
    code: code || 0,
    statusCode: statusCode || undefined,
  };
};
