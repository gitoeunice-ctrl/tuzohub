export interface PayoutRequest {
  redemptionId: string;
  amount: number;
  currency: string;
  destination: string;
  idempotencyKey?: string;
}

export interface PayoutResponse {
  success: boolean;
  externalReference?: string;
  error?: string;
  rawResponse?: any;
}

export interface PayoutProvider {
  name: string;
  executePayout(request: PayoutRequest): Promise<PayoutResponse>;
}

/**
 * Mock provider for testing and local development
 */
export class MockPayoutProvider implements PayoutProvider {
  name = "MockProvider";

  async executePayout(request: PayoutRequest): Promise<PayoutResponse> {
    console.log(`[MockPayout] Processing ${request.amount} ${request.currency} to ${request.destination}...`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simulate random failure (10% chance)
    if (Math.random() < 0.1) {
      return {
        success: false,
        error: "SIMULATED_GATEWAY_TIMEOUT",
      };
    }

    return {
      success: true,
      externalReference: "MOCK-TX-" + Math.random().toString(36).substring(7).toUpperCase(),
      rawResponse: { status: "success", timestamp: new Date().toISOString() },
    };
  }
}
