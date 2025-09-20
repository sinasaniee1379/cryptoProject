export interface BaseError {
  message: string;
  status: number;
  statusCode: number;
  errors?: string[];
  code?: string;
  config?: string;
}

export interface Column {
  pice: string;
  cryptoName: string;
  symbol: string;
  volume: string;
  marketCap: number;
}
