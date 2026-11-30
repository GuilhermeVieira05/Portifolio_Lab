type Command = (string | number)[];

/** Cliente mínimo do Redis REST do Upstash (sem dependência extra). */
export class RedisRest {
  private readonly url: string;
  private readonly token: string;

  constructor(url: string, token: string) {
    this.url = url;
    this.token = token;
  }

  /** Retorna null quando as variáveis do Upstash não estão configuradas. */
  static fromEnv(env: NodeJS.ProcessEnv = process.env): RedisRest | null {
    const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
    const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
    return url && token ? new RedisRest(url.replace(/\/$/, ""), token) : null;
  }

  async pipeline(commands: Command[]): Promise<unknown[]> {
    if (commands.length === 0) return [];
    const response = await fetch(`${this.url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
    });
    if (!response.ok) throw new Error(`Redis HTTP ${response.status}`);
    const items = (await response.json()) as { result?: unknown; error?: string }[];
    return items.map((item) => {
      if (item.error) throw new Error(item.error);
      return item.result;
    });
  }
}
