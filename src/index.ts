// kiwif-uuid-v5-tool: uuid v5
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: kiwif-uuid-v5-tool FILE");
    return 2;
  }
  return 0;
}
