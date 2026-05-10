export interface OtpChallenge {
  phone: string;
  otp: string;
  expiresAt: Date;
}

export interface OtpProvider {
  generate(phone: string): Promise<OtpChallenge>;
  deliver(challenge: OtpChallenge): Promise<void>;
}

export const mockOtpProvider: OtpProvider = {
  async generate(phone: string) {
    return {
      phone,
      otp: '123456',
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    };
  },
  async deliver() {},
};
