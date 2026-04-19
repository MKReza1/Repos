export type QRInputType = 'text' | 'url' | 'wifi' | 'email' | 'sms' | 'phone';

export interface QRCustomization {
  fgColor: string;
  bgColor: string;
  gradient: boolean;
  dotStyle: 'square' | 'dots' | 'classy' | 'rounded' | 'extra-rounded';
  frameText: string;
  logoDataUrl?: string;
}

export interface QRItem {
  id: string;
  name: string;
  payload: string;
  type: QRInputType;
  createdAt: string;
  scans: number;
  isDynamic: boolean;
}
