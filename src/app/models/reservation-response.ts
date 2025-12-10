export interface ReservationResponse
{
  id: number;
  email: string;
  country: string;
  amount: number;
  status?: string;
  riskScore?: number;
  createdAt?: string;
  updatedAt?: string;
}
