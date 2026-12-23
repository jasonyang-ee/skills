/** An anticipated failure: main() prints its message without a stack trace. */
export function expectedError(message, exitCode = 1) {
  return Object.assign(new Error(message), { exitCode });
}

export function usageError(message) {
  return expectedError(message, 2);
}
