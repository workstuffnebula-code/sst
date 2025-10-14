import { TrialRequest, ServerResponse } from '../types';
import { SERVER_API_URL } from './constants';

export async function requestTrial(data: TrialRequest): Promise<ServerResponse> {
  try {
    const response = await fetch(`${SERVER_API_URL}/api/trial`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Trial request failed:', error);
    throw error;
  }
}
