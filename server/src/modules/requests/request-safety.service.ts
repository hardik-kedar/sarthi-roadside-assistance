export async function notifyEmergencyContactsForRequest(_requestId: string, _userId: string) {
  return {
    notified: false,
    provider: 'placeholder'
  };
}

export async function handleNoMechanicFoundFallback(_requestId: string) {
  return {
    fallbackState: 'no_mechanic_found',
    towingEscalationAvailable: true
  };
}

export async function escalateTowingFallback(_requestId: string) {
  return {
    escalated: true,
    provider: 'placeholder'
  };
}
