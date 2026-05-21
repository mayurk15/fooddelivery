declare module "bcryptjs" {
  function hash(data: string, saltOrRounds: number): Promise<string>;
  function compare(data: string, encrypted: string): Promise<boolean>;
  function genSaltSync(rounds?: number): string;
  function hashSync(data: string, saltOrRounds: number): string;
  function compareSync(data: string, encrypted: string): boolean;
}
