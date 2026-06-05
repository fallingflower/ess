import type { ChatProvider } from "@shared/ai-core";

export class ProviderRegistry {
  private readonly providers = new Map<string, ChatProvider>();

  register(provider: ChatProvider) {
    this.providers.set(provider.id, provider);
  }

  get(providerId: string) {
    return this.providers.get(providerId);
  }

  list() {
    return Array.from(this.providers.values());
  }
}
