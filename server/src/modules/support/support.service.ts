import { Dispute } from './support.model.js';

export async function createDispute(raisedByUserId: string, payload: unknown) {
  return Dispute.create({
    raisedByUserId,
    ...(payload as object)
  });
}

export async function listMyDisputes(raisedByUserId: string) {
  return Dispute.find({ raisedByUserId }).sort({ createdAt: -1 }).select('-__v');
}

export async function listAllDisputes() {
  return Dispute.find().sort({ createdAt: -1 }).select('-__v');
}
