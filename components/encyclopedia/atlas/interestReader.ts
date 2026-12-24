import { isPublicReadError } from "@/lib/public-content/readError";

// Only the already published local career directories can survive an upstream outage.
// Never substitute content for unpublished, missing or malformed editions.
export async function interestReader<T, U>(read: () => Promise<T>, directory: () => U) {
  try {
    return await read();
  } catch (error) {
    if (!isPublicReadError(error) || !error.retryable) throw error;
    return directory();
  }
}
