import { faker } from '@faker-js/faker';

export interface Factory<T> {
  generateOne(overrides?: Partial<T>): T;
  generateList(count: number, overrides?: Partial<T>): T[];
}

export abstract class BaseFactory<T> implements Factory<T> {
  protected seed?: number;

  constructor(seed?: number) {
    this.seed = seed;
    if (seed !== undefined) {
      faker.seed(seed);
    }
  }

  abstract generateOne(overrides?: Partial<T>): T;

  generateList(count: number, overrides?: Partial<T>): T[] {
    return Array.from({ length: count }, () => this.generateOne(overrides));
  }

  protected generateId(): string {
    return faker.string.uuid();
  }

  protected generateTimestamp(options?: { days?: number }): string {
    if (options?.days !== undefined) {
      const now = new Date();
      const date = new Date(now.getTime() + options.days * 24 * 60 * 60 * 1000);
      return date.toISOString();
    }
    return faker.date.recent().toISOString();
  }

  protected generateNumericTimestamp(options?: { days?: number }): number {
    return new Date(this.generateTimestamp(options)).getTime();
  }
}
