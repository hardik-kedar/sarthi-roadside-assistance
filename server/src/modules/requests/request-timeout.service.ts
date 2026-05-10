export async function scheduleRequestTimeout(_requestId: string) {
  return {
    scheduled: true,
    provider: 'placeholder'
  };
}

export async function expireTimedOutRequests() {
  return {
    expiredCount: 0
  };
}
