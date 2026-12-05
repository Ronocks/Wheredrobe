import { Injectable } from '@angular/core';

interface ColAPI {
  name?: { value?: string };
}

@Injectable({ providedIn: 'root' })
export class ColNS {
  private readonly baseUrl = 'https://www.thecolorapi.com/id';
  private readonly timeoutMs = 8000;

  async GetCol(hex: string): Promise<string> {
    const cleanHex = hex.replace('#', '');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}?hex=${encodeURIComponent(cleanHex)}`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`The colour service responded with an error (${response.status}).`);
      }
      const data = (await response.json()) as ColAPI;
      const name = data.name?.value;
      if (!name) {
        throw new Error('The colour service did not return a name.');
      }
      return name;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new Error('The colour service took too long to respond.', { cause: error });
      }
      if (error instanceof TypeError) {
        throw new Error('Could not reach the colour service. Check your connection.', { cause: error });
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
}
