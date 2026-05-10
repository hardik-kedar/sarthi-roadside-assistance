export interface OtpMessage {
  phone: string;
  otp: string;
}

export interface SmsMessage {
  phone: string;
  body: string;
}

export interface RequestAlertMessage {
  mechanicUserId: string;
  requestId: string;
  title: string;
  body: string;
}

export interface NotificationProvider {
  sendOtp(message: OtpMessage): Promise<void>;
  sendSms(message: SmsMessage): Promise<void>;
  sendRequestAlert(message: RequestAlertMessage): Promise<void>;
}

export const mockNotificationProvider: NotificationProvider = {
  async sendOtp() {},
  async sendSms() {},
  async sendRequestAlert() {}
};
