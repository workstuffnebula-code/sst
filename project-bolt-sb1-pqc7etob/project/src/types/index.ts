export interface Product {
  id: string;
  name: string;
  price: number;
  duration: string;
  type: 'ehi' | 'streaming';
  features: string[];
  whmcsProductId: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface TrialRequest {
  name: string;
  email: string;
}

export interface ServerResponse {
  success: boolean;
  message: string;
}
