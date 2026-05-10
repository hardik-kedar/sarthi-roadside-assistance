import { Notification } from './notification.model.js';
import {
  mockNotificationProvider,
  type OtpMessage,
  type RequestAlertMessage,
  type SmsMessage
} from './notification.provider.js';

export async function queueOtp(message: OtpMessage) {
  await mockNotificationProvider.sendOtp(message);

  return Notification.create({
    channel: 'otp',
    type: 'otp_login',
    recipient: message.phone,
    body: 'OTP queued',
    status: 'queued'
  });
}

export async function queueSms(message: SmsMessage) {
  await mockNotificationProvider.sendSms(message);

  return Notification.create({
    channel: 'sms',
    type: 'request_update',
    recipient: message.phone,
    body: message.body,
    status: 'queued'
  });
}

export async function queueRequestAlert(message: RequestAlertMessage) {
  await mockNotificationProvider.sendRequestAlert(message);

  return Notification.create({
    userId: message.mechanicUserId,
    channel: 'push',
    type: 'request_alert',
    recipient: message.mechanicUserId,
    title: message.title,
    body: message.body,
    payload: { requestId: message.requestId },
    status: 'queued'
  });
}
