export function maskAadhaar(aadhaarLast4: string) {
  return `********${aadhaarLast4}`;
}

export function prepareEncryptedAadhaarPlaceholder(aadhaarLast4: string) {
  return {
    aadhaarLast4,
    aadhaarEncryptedRef: null,
    aadhaarEncryptionVersion: null
  };
}
