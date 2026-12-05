
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Applicant
 * 
 */
export type Applicant = $Result.DefaultSelection<Prisma.$ApplicantPayload>
/**
 * Model Application
 * 
 */
export type Application = $Result.DefaultSelection<Prisma.$ApplicationPayload>
/**
 * Model FeeObligation
 * 
 */
export type FeeObligation = $Result.DefaultSelection<Prisma.$FeeObligationPayload>
/**
 * Model PaymentAttempt
 * 
 */
export type PaymentAttempt = $Result.DefaultSelection<Prisma.$PaymentAttemptPayload>
/**
 * Model RefundRecord
 * 
 */
export type RefundRecord = $Result.DefaultSelection<Prisma.$RefundRecordPayload>
/**
 * Model PaymentGatewayEvent
 * 
 */
export type PaymentGatewayEvent = $Result.DefaultSelection<Prisma.$PaymentGatewayEventPayload>
/**
 * Model SystemClockState
 * 
 */
export type SystemClockState = $Result.DefaultSelection<Prisma.$SystemClockStatePayload>
/**
 * Model OutboxEvent
 * 
 */
export type OutboxEvent = $Result.DefaultSelection<Prisma.$OutboxEventPayload>
/**
 * Model ProcessedEvent
 * 
 */
export type ProcessedEvent = $Result.DefaultSelection<Prisma.$ProcessedEventPayload>
/**
 * Model JobDispatch
 * 
 */
export type JobDispatch = $Result.DefaultSelection<Prisma.$JobDispatchPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  CANDIDATE: 'CANDIDATE',
  ADMIN: 'ADMIN',
  EXPERT: 'EXPERT',
  SCANNER_OP: 'SCANNER_OP',
  FINANCE: 'FINANCE',
  HELPDESK: 'HELPDESK',
  DEPARTMENT: 'DEPARTMENT'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const ApplicationStatus: {
  DRAFT: 'DRAFT',
  SUBMITTED: 'SUBMITTED',
  CANCELLED: 'CANCELLED'
};

export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus]


export const ObligationType: {
  EXAM_FEE: 'EXAM_FEE',
  OBJECTION_FEE: 'OBJECTION_FEE'
};

export type ObligationType = (typeof ObligationType)[keyof typeof ObligationType]


export const ObligationStatus: {
  WAIVED: 'WAIVED',
  PENDING: 'PENDING',
  PAID: 'PAID',
  REFUND_PENDING: 'REFUND_PENDING',
  REFUNDED: 'REFUNDED'
};

export type ObligationStatus = (typeof ObligationStatus)[keyof typeof ObligationStatus]


export const AttemptStatus: {
  INITIATED: 'INITIATED',
  PENDING_RECONCILE: 'PENDING_RECONCILE',
  CAPTURED: 'CAPTURED',
  FAILED: 'FAILED',
  LATE_CAPTURED_DUPLICATE: 'LATE_CAPTURED_DUPLICATE'
};

export type AttemptStatus = (typeof AttemptStatus)[keyof typeof AttemptStatus]


export const RefundStatus: {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type RefundStatus = (typeof RefundStatus)[keyof typeof RefundStatus]


export const ClockMode: {
  REAL: 'REAL',
  VIRTUAL: 'VIRTUAL'
};

export type ClockMode = (typeof ClockMode)[keyof typeof ClockMode]


export const OutboxStatus: {
  PENDING: 'PENDING',
  PUBLISHED: 'PUBLISHED'
};

export type OutboxStatus = (typeof OutboxStatus)[keyof typeof OutboxStatus]


export const JobDispatchStatus: {
  PENDING: 'PENDING',
  ENQUEUED: 'ENQUEUED',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type JobDispatchStatus = (typeof JobDispatchStatus)[keyof typeof JobDispatchStatus]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type ApplicationStatus = $Enums.ApplicationStatus

export const ApplicationStatus: typeof $Enums.ApplicationStatus

export type ObligationType = $Enums.ObligationType

export const ObligationType: typeof $Enums.ObligationType

export type ObligationStatus = $Enums.ObligationStatus

export const ObligationStatus: typeof $Enums.ObligationStatus

export type AttemptStatus = $Enums.AttemptStatus

export const AttemptStatus: typeof $Enums.AttemptStatus

export type RefundStatus = $Enums.RefundStatus

export const RefundStatus: typeof $Enums.RefundStatus

export type ClockMode = $Enums.ClockMode

export const ClockMode: typeof $Enums.ClockMode

export type OutboxStatus = $Enums.OutboxStatus

export const OutboxStatus: typeof $Enums.OutboxStatus

export type JobDispatchStatus = $Enums.JobDispatchStatus

export const JobDispatchStatus: typeof $Enums.JobDispatchStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Applicants
 * const applicants = await prisma.applicant.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Applicants
   * const applicants = await prisma.applicant.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.applicant`: Exposes CRUD operations for the **Applicant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Applicants
    * const applicants = await prisma.applicant.findMany()
    * ```
    */
  get applicant(): Prisma.ApplicantDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.application`: Exposes CRUD operations for the **Application** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Applications
    * const applications = await prisma.application.findMany()
    * ```
    */
  get application(): Prisma.ApplicationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.feeObligation`: Exposes CRUD operations for the **FeeObligation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FeeObligations
    * const feeObligations = await prisma.feeObligation.findMany()
    * ```
    */
  get feeObligation(): Prisma.FeeObligationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paymentAttempt`: Exposes CRUD operations for the **PaymentAttempt** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentAttempts
    * const paymentAttempts = await prisma.paymentAttempt.findMany()
    * ```
    */
  get paymentAttempt(): Prisma.PaymentAttemptDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.refundRecord`: Exposes CRUD operations for the **RefundRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefundRecords
    * const refundRecords = await prisma.refundRecord.findMany()
    * ```
    */
  get refundRecord(): Prisma.RefundRecordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paymentGatewayEvent`: Exposes CRUD operations for the **PaymentGatewayEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaymentGatewayEvents
    * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany()
    * ```
    */
  get paymentGatewayEvent(): Prisma.PaymentGatewayEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.systemClockState`: Exposes CRUD operations for the **SystemClockState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemClockStates
    * const systemClockStates = await prisma.systemClockState.findMany()
    * ```
    */
  get systemClockState(): Prisma.SystemClockStateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutboxEvents
    * const outboxEvents = await prisma.outboxEvent.findMany()
    * ```
    */
  get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.processedEvent`: Exposes CRUD operations for the **ProcessedEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProcessedEvents
    * const processedEvents = await prisma.processedEvent.findMany()
    * ```
    */
  get processedEvent(): Prisma.ProcessedEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jobDispatch`: Exposes CRUD operations for the **JobDispatch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JobDispatches
    * const jobDispatches = await prisma.jobDispatch.findMany()
    * ```
    */
  get jobDispatch(): Prisma.JobDispatchDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Applicant: 'Applicant',
    Application: 'Application',
    FeeObligation: 'FeeObligation',
    PaymentAttempt: 'PaymentAttempt',
    RefundRecord: 'RefundRecord',
    PaymentGatewayEvent: 'PaymentGatewayEvent',
    SystemClockState: 'SystemClockState',
    OutboxEvent: 'OutboxEvent',
    ProcessedEvent: 'ProcessedEvent',
    JobDispatch: 'JobDispatch'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "applicant" | "application" | "feeObligation" | "paymentAttempt" | "refundRecord" | "paymentGatewayEvent" | "systemClockState" | "outboxEvent" | "processedEvent" | "jobDispatch"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Applicant: {
        payload: Prisma.$ApplicantPayload<ExtArgs>
        fields: Prisma.ApplicantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          findFirst: {
            args: Prisma.ApplicantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          findMany: {
            args: Prisma.ApplicantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>[]
          }
          create: {
            args: Prisma.ApplicantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          createMany: {
            args: Prisma.ApplicantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>[]
          }
          delete: {
            args: Prisma.ApplicantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          update: {
            args: Prisma.ApplicantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          deleteMany: {
            args: Prisma.ApplicantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApplicantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>[]
          }
          upsert: {
            args: Prisma.ApplicantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantPayload>
          }
          aggregate: {
            args: Prisma.ApplicantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplicant>
          }
          groupBy: {
            args: Prisma.ApplicantGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicantGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicantCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicantCountAggregateOutputType> | number
          }
        }
      }
      Application: {
        payload: Prisma.$ApplicationPayload<ExtArgs>
        fields: Prisma.ApplicationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findFirst: {
            args: Prisma.ApplicationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findMany: {
            args: Prisma.ApplicationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          create: {
            args: Prisma.ApplicationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          createMany: {
            args: Prisma.ApplicationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          delete: {
            args: Prisma.ApplicationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          update: {
            args: Prisma.ApplicationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          deleteMany: {
            args: Prisma.ApplicationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApplicationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          upsert: {
            args: Prisma.ApplicationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          aggregate: {
            args: Prisma.ApplicationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplication>
          }
          groupBy: {
            args: Prisma.ApplicationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicationCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicationCountAggregateOutputType> | number
          }
        }
      }
      FeeObligation: {
        payload: Prisma.$FeeObligationPayload<ExtArgs>
        fields: Prisma.FeeObligationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FeeObligationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FeeObligationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          findFirst: {
            args: Prisma.FeeObligationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FeeObligationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          findMany: {
            args: Prisma.FeeObligationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>[]
          }
          create: {
            args: Prisma.FeeObligationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          createMany: {
            args: Prisma.FeeObligationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FeeObligationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>[]
          }
          delete: {
            args: Prisma.FeeObligationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          update: {
            args: Prisma.FeeObligationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          deleteMany: {
            args: Prisma.FeeObligationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FeeObligationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FeeObligationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>[]
          }
          upsert: {
            args: Prisma.FeeObligationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeObligationPayload>
          }
          aggregate: {
            args: Prisma.FeeObligationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFeeObligation>
          }
          groupBy: {
            args: Prisma.FeeObligationGroupByArgs<ExtArgs>
            result: $Utils.Optional<FeeObligationGroupByOutputType>[]
          }
          count: {
            args: Prisma.FeeObligationCountArgs<ExtArgs>
            result: $Utils.Optional<FeeObligationCountAggregateOutputType> | number
          }
        }
      }
      PaymentAttempt: {
        payload: Prisma.$PaymentAttemptPayload<ExtArgs>
        fields: Prisma.PaymentAttemptFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentAttemptFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentAttemptFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          findFirst: {
            args: Prisma.PaymentAttemptFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentAttemptFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          findMany: {
            args: Prisma.PaymentAttemptFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>[]
          }
          create: {
            args: Prisma.PaymentAttemptCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          createMany: {
            args: Prisma.PaymentAttemptCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentAttemptCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>[]
          }
          delete: {
            args: Prisma.PaymentAttemptDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          update: {
            args: Prisma.PaymentAttemptUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          deleteMany: {
            args: Prisma.PaymentAttemptDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentAttemptUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentAttemptUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>[]
          }
          upsert: {
            args: Prisma.PaymentAttemptUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentAttemptPayload>
          }
          aggregate: {
            args: Prisma.PaymentAttemptAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentAttempt>
          }
          groupBy: {
            args: Prisma.PaymentAttemptGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentAttemptGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentAttemptCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentAttemptCountAggregateOutputType> | number
          }
        }
      }
      RefundRecord: {
        payload: Prisma.$RefundRecordPayload<ExtArgs>
        fields: Prisma.RefundRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefundRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefundRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          findFirst: {
            args: Prisma.RefundRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefundRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          findMany: {
            args: Prisma.RefundRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>[]
          }
          create: {
            args: Prisma.RefundRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          createMany: {
            args: Prisma.RefundRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefundRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>[]
          }
          delete: {
            args: Prisma.RefundRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          update: {
            args: Prisma.RefundRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          deleteMany: {
            args: Prisma.RefundRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefundRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RefundRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>[]
          }
          upsert: {
            args: Prisma.RefundRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefundRecordPayload>
          }
          aggregate: {
            args: Prisma.RefundRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefundRecord>
          }
          groupBy: {
            args: Prisma.RefundRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefundRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefundRecordCountArgs<ExtArgs>
            result: $Utils.Optional<RefundRecordCountAggregateOutputType> | number
          }
        }
      }
      PaymentGatewayEvent: {
        payload: Prisma.$PaymentGatewayEventPayload<ExtArgs>
        fields: Prisma.PaymentGatewayEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentGatewayEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          findFirst: {
            args: Prisma.PaymentGatewayEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          findMany: {
            args: Prisma.PaymentGatewayEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>[]
          }
          create: {
            args: Prisma.PaymentGatewayEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          createMany: {
            args: Prisma.PaymentGatewayEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentGatewayEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>[]
          }
          delete: {
            args: Prisma.PaymentGatewayEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          update: {
            args: Prisma.PaymentGatewayEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          deleteMany: {
            args: Prisma.PaymentGatewayEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentGatewayEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentGatewayEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>[]
          }
          upsert: {
            args: Prisma.PaymentGatewayEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>
          }
          aggregate: {
            args: Prisma.PaymentGatewayEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaymentGatewayEvent>
          }
          groupBy: {
            args: Prisma.PaymentGatewayEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentGatewayEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentGatewayEventCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentGatewayEventCountAggregateOutputType> | number
          }
        }
      }
      SystemClockState: {
        payload: Prisma.$SystemClockStatePayload<ExtArgs>
        fields: Prisma.SystemClockStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemClockStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemClockStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          findFirst: {
            args: Prisma.SystemClockStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemClockStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          findMany: {
            args: Prisma.SystemClockStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>[]
          }
          create: {
            args: Prisma.SystemClockStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          createMany: {
            args: Prisma.SystemClockStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemClockStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>[]
          }
          delete: {
            args: Prisma.SystemClockStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          update: {
            args: Prisma.SystemClockStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          deleteMany: {
            args: Prisma.SystemClockStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemClockStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SystemClockStateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>[]
          }
          upsert: {
            args: Prisma.SystemClockStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemClockStatePayload>
          }
          aggregate: {
            args: Prisma.SystemClockStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemClockState>
          }
          groupBy: {
            args: Prisma.SystemClockStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemClockStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemClockStateCountArgs<ExtArgs>
            result: $Utils.Optional<SystemClockStateCountAggregateOutputType> | number
          }
        }
      }
      OutboxEvent: {
        payload: Prisma.$OutboxEventPayload<ExtArgs>
        fields: Prisma.OutboxEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findFirst: {
            args: Prisma.OutboxEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findMany: {
            args: Prisma.OutboxEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          create: {
            args: Prisma.OutboxEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          createMany: {
            args: Prisma.OutboxEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutboxEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          delete: {
            args: Prisma.OutboxEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          update: {
            args: Prisma.OutboxEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          deleteMany: {
            args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutboxEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          upsert: {
            args: Prisma.OutboxEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          aggregate: {
            args: Prisma.OutboxEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutboxEvent>
          }
          groupBy: {
            args: Prisma.OutboxEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutboxEventCountArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventCountAggregateOutputType> | number
          }
        }
      }
      ProcessedEvent: {
        payload: Prisma.$ProcessedEventPayload<ExtArgs>
        fields: Prisma.ProcessedEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProcessedEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProcessedEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          findFirst: {
            args: Prisma.ProcessedEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProcessedEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          findMany: {
            args: Prisma.ProcessedEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>[]
          }
          create: {
            args: Prisma.ProcessedEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          createMany: {
            args: Prisma.ProcessedEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProcessedEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>[]
          }
          delete: {
            args: Prisma.ProcessedEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          update: {
            args: Prisma.ProcessedEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          deleteMany: {
            args: Prisma.ProcessedEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProcessedEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProcessedEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>[]
          }
          upsert: {
            args: Prisma.ProcessedEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcessedEventPayload>
          }
          aggregate: {
            args: Prisma.ProcessedEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProcessedEvent>
          }
          groupBy: {
            args: Prisma.ProcessedEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProcessedEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProcessedEventCountArgs<ExtArgs>
            result: $Utils.Optional<ProcessedEventCountAggregateOutputType> | number
          }
        }
      }
      JobDispatch: {
        payload: Prisma.$JobDispatchPayload<ExtArgs>
        fields: Prisma.JobDispatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobDispatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobDispatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          findFirst: {
            args: Prisma.JobDispatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobDispatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          findMany: {
            args: Prisma.JobDispatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>[]
          }
          create: {
            args: Prisma.JobDispatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          createMany: {
            args: Prisma.JobDispatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobDispatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>[]
          }
          delete: {
            args: Prisma.JobDispatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          update: {
            args: Prisma.JobDispatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          deleteMany: {
            args: Prisma.JobDispatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobDispatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobDispatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>[]
          }
          upsert: {
            args: Prisma.JobDispatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobDispatchPayload>
          }
          aggregate: {
            args: Prisma.JobDispatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJobDispatch>
          }
          groupBy: {
            args: Prisma.JobDispatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobDispatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobDispatchCountArgs<ExtArgs>
            result: $Utils.Optional<JobDispatchCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    applicant?: ApplicantOmit
    application?: ApplicationOmit
    feeObligation?: FeeObligationOmit
    paymentAttempt?: PaymentAttemptOmit
    refundRecord?: RefundRecordOmit
    paymentGatewayEvent?: PaymentGatewayEventOmit
    systemClockState?: SystemClockStateOmit
    outboxEvent?: OutboxEventOmit
    processedEvent?: ProcessedEventOmit
    jobDispatch?: JobDispatchOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type FeeObligationCountOutputType
   */

  export type FeeObligationCountOutputType = {
    attempts: number
  }

  export type FeeObligationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attempts?: boolean | FeeObligationCountOutputTypeCountAttemptsArgs
  }

  // Custom InputTypes
  /**
   * FeeObligationCountOutputType without action
   */
  export type FeeObligationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligationCountOutputType
     */
    select?: FeeObligationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FeeObligationCountOutputType without action
   */
  export type FeeObligationCountOutputTypeCountAttemptsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAttemptWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Applicant
   */

  export type AggregateApplicant = {
    _count: ApplicantCountAggregateOutputType | null
    _min: ApplicantMinAggregateOutputType | null
    _max: ApplicantMaxAggregateOutputType | null
  }

  export type ApplicantMinAggregateOutputType = {
    id: string | null
    email: string | null
    phone: string | null
    fullName: string | null
    dob: Date | null
    role: $Enums.UserRole | null
    departmentId: string | null
    passwordHash: string | null
    createdAt: Date | null
  }

  export type ApplicantMaxAggregateOutputType = {
    id: string | null
    email: string | null
    phone: string | null
    fullName: string | null
    dob: Date | null
    role: $Enums.UserRole | null
    departmentId: string | null
    passwordHash: string | null
    createdAt: Date | null
  }

  export type ApplicantCountAggregateOutputType = {
    id: number
    email: number
    phone: number
    fullName: number
    dob: number
    role: number
    departmentId: number
    passwordHash: number
    createdAt: number
    _all: number
  }


  export type ApplicantMinAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    fullName?: true
    dob?: true
    role?: true
    departmentId?: true
    passwordHash?: true
    createdAt?: true
  }

  export type ApplicantMaxAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    fullName?: true
    dob?: true
    role?: true
    departmentId?: true
    passwordHash?: true
    createdAt?: true
  }

  export type ApplicantCountAggregateInputType = {
    id?: true
    email?: true
    phone?: true
    fullName?: true
    dob?: true
    role?: true
    departmentId?: true
    passwordHash?: true
    createdAt?: true
    _all?: true
  }

  export type ApplicantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Applicant to aggregate.
     */
    where?: ApplicantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applicants to fetch.
     */
    orderBy?: ApplicantOrderByWithRelationInput | ApplicantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applicants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applicants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Applicants
    **/
    _count?: true | ApplicantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicantMaxAggregateInputType
  }

  export type GetApplicantAggregateType<T extends ApplicantAggregateArgs> = {
        [P in keyof T & keyof AggregateApplicant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplicant[P]>
      : GetScalarType<T[P], AggregateApplicant[P]>
  }




  export type ApplicantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicantWhereInput
    orderBy?: ApplicantOrderByWithAggregationInput | ApplicantOrderByWithAggregationInput[]
    by: ApplicantScalarFieldEnum[] | ApplicantScalarFieldEnum
    having?: ApplicantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicantCountAggregateInputType | true
    _min?: ApplicantMinAggregateInputType
    _max?: ApplicantMaxAggregateInputType
  }

  export type ApplicantGroupByOutputType = {
    id: string
    email: string
    phone: string
    fullName: string
    dob: Date
    role: $Enums.UserRole
    departmentId: string | null
    passwordHash: string
    createdAt: Date
    _count: ApplicantCountAggregateOutputType | null
    _min: ApplicantMinAggregateOutputType | null
    _max: ApplicantMaxAggregateOutputType | null
  }

  type GetApplicantGroupByPayload<T extends ApplicantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicantGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicantGroupByOutputType[P]>
        }
      >
    >


  export type ApplicantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    fullName?: boolean
    dob?: boolean
    role?: boolean
    departmentId?: boolean
    passwordHash?: boolean
    createdAt?: boolean
    application?: boolean | Applicant$applicationArgs<ExtArgs>
  }, ExtArgs["result"]["applicant"]>

  export type ApplicantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    fullName?: boolean
    dob?: boolean
    role?: boolean
    departmentId?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["applicant"]>

  export type ApplicantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    phone?: boolean
    fullName?: boolean
    dob?: boolean
    role?: boolean
    departmentId?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["applicant"]>

  export type ApplicantSelectScalar = {
    id?: boolean
    email?: boolean
    phone?: boolean
    fullName?: boolean
    dob?: boolean
    role?: boolean
    departmentId?: boolean
    passwordHash?: boolean
    createdAt?: boolean
  }

  export type ApplicantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "phone" | "fullName" | "dob" | "role" | "departmentId" | "passwordHash" | "createdAt", ExtArgs["result"]["applicant"]>
  export type ApplicantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | Applicant$applicationArgs<ExtArgs>
  }
  export type ApplicantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ApplicantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ApplicantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Applicant"
    objects: {
      application: Prisma.$ApplicationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      phone: string
      fullName: string
      dob: Date
      role: $Enums.UserRole
      departmentId: string | null
      passwordHash: string
      createdAt: Date
    }, ExtArgs["result"]["applicant"]>
    composites: {}
  }

  type ApplicantGetPayload<S extends boolean | null | undefined | ApplicantDefaultArgs> = $Result.GetResult<Prisma.$ApplicantPayload, S>

  type ApplicantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApplicantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplicantCountAggregateInputType | true
    }

  export interface ApplicantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Applicant'], meta: { name: 'Applicant' } }
    /**
     * Find zero or one Applicant that matches the filter.
     * @param {ApplicantFindUniqueArgs} args - Arguments to find a Applicant
     * @example
     * // Get one Applicant
     * const applicant = await prisma.applicant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicantFindUniqueArgs>(args: SelectSubset<T, ApplicantFindUniqueArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Applicant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApplicantFindUniqueOrThrowArgs} args - Arguments to find a Applicant
     * @example
     * // Get one Applicant
     * const applicant = await prisma.applicant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicantFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Applicant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantFindFirstArgs} args - Arguments to find a Applicant
     * @example
     * // Get one Applicant
     * const applicant = await prisma.applicant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicantFindFirstArgs>(args?: SelectSubset<T, ApplicantFindFirstArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Applicant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantFindFirstOrThrowArgs} args - Arguments to find a Applicant
     * @example
     * // Get one Applicant
     * const applicant = await prisma.applicant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicantFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicantFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Applicants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Applicants
     * const applicants = await prisma.applicant.findMany()
     * 
     * // Get first 10 Applicants
     * const applicants = await prisma.applicant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applicantWithIdOnly = await prisma.applicant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplicantFindManyArgs>(args?: SelectSubset<T, ApplicantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Applicant.
     * @param {ApplicantCreateArgs} args - Arguments to create a Applicant.
     * @example
     * // Create one Applicant
     * const Applicant = await prisma.applicant.create({
     *   data: {
     *     // ... data to create a Applicant
     *   }
     * })
     * 
     */
    create<T extends ApplicantCreateArgs>(args: SelectSubset<T, ApplicantCreateArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Applicants.
     * @param {ApplicantCreateManyArgs} args - Arguments to create many Applicants.
     * @example
     * // Create many Applicants
     * const applicant = await prisma.applicant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicantCreateManyArgs>(args?: SelectSubset<T, ApplicantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Applicants and returns the data saved in the database.
     * @param {ApplicantCreateManyAndReturnArgs} args - Arguments to create many Applicants.
     * @example
     * // Create many Applicants
     * const applicant = await prisma.applicant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Applicants and only return the `id`
     * const applicantWithIdOnly = await prisma.applicant.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicantCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Applicant.
     * @param {ApplicantDeleteArgs} args - Arguments to delete one Applicant.
     * @example
     * // Delete one Applicant
     * const Applicant = await prisma.applicant.delete({
     *   where: {
     *     // ... filter to delete one Applicant
     *   }
     * })
     * 
     */
    delete<T extends ApplicantDeleteArgs>(args: SelectSubset<T, ApplicantDeleteArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Applicant.
     * @param {ApplicantUpdateArgs} args - Arguments to update one Applicant.
     * @example
     * // Update one Applicant
     * const applicant = await prisma.applicant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicantUpdateArgs>(args: SelectSubset<T, ApplicantUpdateArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Applicants.
     * @param {ApplicantDeleteManyArgs} args - Arguments to filter Applicants to delete.
     * @example
     * // Delete a few Applicants
     * const { count } = await prisma.applicant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicantDeleteManyArgs>(args?: SelectSubset<T, ApplicantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applicants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Applicants
     * const applicant = await prisma.applicant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicantUpdateManyArgs>(args: SelectSubset<T, ApplicantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applicants and returns the data updated in the database.
     * @param {ApplicantUpdateManyAndReturnArgs} args - Arguments to update many Applicants.
     * @example
     * // Update many Applicants
     * const applicant = await prisma.applicant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Applicants and only return the `id`
     * const applicantWithIdOnly = await prisma.applicant.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ApplicantUpdateManyAndReturnArgs>(args: SelectSubset<T, ApplicantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Applicant.
     * @param {ApplicantUpsertArgs} args - Arguments to update or create a Applicant.
     * @example
     * // Update or create a Applicant
     * const applicant = await prisma.applicant.upsert({
     *   create: {
     *     // ... data to create a Applicant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Applicant we want to update
     *   }
     * })
     */
    upsert<T extends ApplicantUpsertArgs>(args: SelectSubset<T, ApplicantUpsertArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Applicants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantCountArgs} args - Arguments to filter Applicants to count.
     * @example
     * // Count the number of Applicants
     * const count = await prisma.applicant.count({
     *   where: {
     *     // ... the filter for the Applicants we want to count
     *   }
     * })
    **/
    count<T extends ApplicantCountArgs>(
      args?: Subset<T, ApplicantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Applicant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplicantAggregateArgs>(args: Subset<T, ApplicantAggregateArgs>): Prisma.PrismaPromise<GetApplicantAggregateType<T>>

    /**
     * Group by Applicant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplicantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicantGroupByArgs['orderBy'] }
        : { orderBy?: ApplicantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplicantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Applicant model
   */
  readonly fields: ApplicantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Applicant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    application<T extends Applicant$applicationArgs<ExtArgs> = {}>(args?: Subset<T, Applicant$applicationArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Applicant model
   */
  interface ApplicantFieldRefs {
    readonly id: FieldRef<"Applicant", 'String'>
    readonly email: FieldRef<"Applicant", 'String'>
    readonly phone: FieldRef<"Applicant", 'String'>
    readonly fullName: FieldRef<"Applicant", 'String'>
    readonly dob: FieldRef<"Applicant", 'DateTime'>
    readonly role: FieldRef<"Applicant", 'UserRole'>
    readonly departmentId: FieldRef<"Applicant", 'String'>
    readonly passwordHash: FieldRef<"Applicant", 'String'>
    readonly createdAt: FieldRef<"Applicant", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Applicant findUnique
   */
  export type ApplicantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter, which Applicant to fetch.
     */
    where: ApplicantWhereUniqueInput
  }

  /**
   * Applicant findUniqueOrThrow
   */
  export type ApplicantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter, which Applicant to fetch.
     */
    where: ApplicantWhereUniqueInput
  }

  /**
   * Applicant findFirst
   */
  export type ApplicantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter, which Applicant to fetch.
     */
    where?: ApplicantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applicants to fetch.
     */
    orderBy?: ApplicantOrderByWithRelationInput | ApplicantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applicants.
     */
    cursor?: ApplicantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applicants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applicants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applicants.
     */
    distinct?: ApplicantScalarFieldEnum | ApplicantScalarFieldEnum[]
  }

  /**
   * Applicant findFirstOrThrow
   */
  export type ApplicantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter, which Applicant to fetch.
     */
    where?: ApplicantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applicants to fetch.
     */
    orderBy?: ApplicantOrderByWithRelationInput | ApplicantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applicants.
     */
    cursor?: ApplicantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applicants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applicants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applicants.
     */
    distinct?: ApplicantScalarFieldEnum | ApplicantScalarFieldEnum[]
  }

  /**
   * Applicant findMany
   */
  export type ApplicantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter, which Applicants to fetch.
     */
    where?: ApplicantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applicants to fetch.
     */
    orderBy?: ApplicantOrderByWithRelationInput | ApplicantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Applicants.
     */
    cursor?: ApplicantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applicants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applicants.
     */
    skip?: number
    distinct?: ApplicantScalarFieldEnum | ApplicantScalarFieldEnum[]
  }

  /**
   * Applicant create
   */
  export type ApplicantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * The data needed to create a Applicant.
     */
    data: XOR<ApplicantCreateInput, ApplicantUncheckedCreateInput>
  }

  /**
   * Applicant createMany
   */
  export type ApplicantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Applicants.
     */
    data: ApplicantCreateManyInput | ApplicantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Applicant createManyAndReturn
   */
  export type ApplicantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * The data used to create many Applicants.
     */
    data: ApplicantCreateManyInput | ApplicantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Applicant update
   */
  export type ApplicantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * The data needed to update a Applicant.
     */
    data: XOR<ApplicantUpdateInput, ApplicantUncheckedUpdateInput>
    /**
     * Choose, which Applicant to update.
     */
    where: ApplicantWhereUniqueInput
  }

  /**
   * Applicant updateMany
   */
  export type ApplicantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Applicants.
     */
    data: XOR<ApplicantUpdateManyMutationInput, ApplicantUncheckedUpdateManyInput>
    /**
     * Filter which Applicants to update
     */
    where?: ApplicantWhereInput
    /**
     * Limit how many Applicants to update.
     */
    limit?: number
  }

  /**
   * Applicant updateManyAndReturn
   */
  export type ApplicantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * The data used to update Applicants.
     */
    data: XOR<ApplicantUpdateManyMutationInput, ApplicantUncheckedUpdateManyInput>
    /**
     * Filter which Applicants to update
     */
    where?: ApplicantWhereInput
    /**
     * Limit how many Applicants to update.
     */
    limit?: number
  }

  /**
   * Applicant upsert
   */
  export type ApplicantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * The filter to search for the Applicant to update in case it exists.
     */
    where: ApplicantWhereUniqueInput
    /**
     * In case the Applicant found by the `where` argument doesn't exist, create a new Applicant with this data.
     */
    create: XOR<ApplicantCreateInput, ApplicantUncheckedCreateInput>
    /**
     * In case the Applicant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicantUpdateInput, ApplicantUncheckedUpdateInput>
  }

  /**
   * Applicant delete
   */
  export type ApplicantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
    /**
     * Filter which Applicant to delete.
     */
    where: ApplicantWhereUniqueInput
  }

  /**
   * Applicant deleteMany
   */
  export type ApplicantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Applicants to delete
     */
    where?: ApplicantWhereInput
    /**
     * Limit how many Applicants to delete.
     */
    limit?: number
  }

  /**
   * Applicant.application
   */
  export type Applicant$applicationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    where?: ApplicationWhereInput
  }

  /**
   * Applicant without action
   */
  export type ApplicantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Applicant
     */
    select?: ApplicantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Applicant
     */
    omit?: ApplicantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicantInclude<ExtArgs> | null
  }


  /**
   * Model Application
   */

  export type AggregateApplication = {
    _count: ApplicationCountAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  export type ApplicationMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    examCycle: string | null
    prefDistrict1: string | null
    prefDistrict2: string | null
    prefDistrict3: string | null
    needsGroundFloor: boolean | null
    needsScribe: boolean | null
    feeWaiverEligible: boolean | null
    photoObjectKey: string | null
    photoSha256: string | null
    status: $Enums.ApplicationStatus | null
    appliedAt: Date | null
  }

  export type ApplicationMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    examCycle: string | null
    prefDistrict1: string | null
    prefDistrict2: string | null
    prefDistrict3: string | null
    needsGroundFloor: boolean | null
    needsScribe: boolean | null
    feeWaiverEligible: boolean | null
    photoObjectKey: string | null
    photoSha256: string | null
    status: $Enums.ApplicationStatus | null
    appliedAt: Date | null
  }

  export type ApplicationCountAggregateOutputType = {
    id: number
    applicantId: number
    examCycle: number
    prefDistrict1: number
    prefDistrict2: number
    prefDistrict3: number
    needsGroundFloor: number
    needsScribe: number
    feeWaiverEligible: number
    photoObjectKey: number
    photoSha256: number
    deptPreferences: number
    status: number
    appliedAt: number
    _all: number
  }


  export type ApplicationMinAggregateInputType = {
    id?: true
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    feeWaiverEligible?: true
    photoObjectKey?: true
    photoSha256?: true
    status?: true
    appliedAt?: true
  }

  export type ApplicationMaxAggregateInputType = {
    id?: true
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    feeWaiverEligible?: true
    photoObjectKey?: true
    photoSha256?: true
    status?: true
    appliedAt?: true
  }

  export type ApplicationCountAggregateInputType = {
    id?: true
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    feeWaiverEligible?: true
    photoObjectKey?: true
    photoSha256?: true
    deptPreferences?: true
    status?: true
    appliedAt?: true
    _all?: true
  }

  export type ApplicationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Application to aggregate.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Applications
    **/
    _count?: true | ApplicationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicationMaxAggregateInputType
  }

  export type GetApplicationAggregateType<T extends ApplicationAggregateArgs> = {
        [P in keyof T & keyof AggregateApplication]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplication[P]>
      : GetScalarType<T[P], AggregateApplication[P]>
  }




  export type ApplicationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationWhereInput
    orderBy?: ApplicationOrderByWithAggregationInput | ApplicationOrderByWithAggregationInput[]
    by: ApplicationScalarFieldEnum[] | ApplicationScalarFieldEnum
    having?: ApplicationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicationCountAggregateInputType | true
    _min?: ApplicationMinAggregateInputType
    _max?: ApplicationMaxAggregateInputType
  }

  export type ApplicationGroupByOutputType = {
    id: string
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor: boolean
    needsScribe: boolean
    feeWaiverEligible: boolean
    photoObjectKey: string | null
    photoSha256: string | null
    deptPreferences: JsonValue
    status: $Enums.ApplicationStatus
    appliedAt: Date
    _count: ApplicationCountAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  type GetApplicationGroupByPayload<T extends ApplicationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
        }
      >
    >


  export type ApplicationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    deptPreferences?: boolean
    status?: boolean
    appliedAt?: boolean
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    deptPreferences?: boolean
    status?: boolean
    appliedAt?: boolean
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    deptPreferences?: boolean
    status?: boolean
    appliedAt?: boolean
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectScalar = {
    id?: boolean
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    deptPreferences?: boolean
    status?: boolean
    appliedAt?: boolean
  }

  export type ApplicationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "examCycle" | "prefDistrict1" | "prefDistrict2" | "prefDistrict3" | "needsGroundFloor" | "needsScribe" | "feeWaiverEligible" | "photoObjectKey" | "photoSha256" | "deptPreferences" | "status" | "appliedAt", ExtArgs["result"]["application"]>
  export type ApplicationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }
  export type ApplicationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }
  export type ApplicationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    applicant?: boolean | ApplicantDefaultArgs<ExtArgs>
  }

  export type $ApplicationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Application"
    objects: {
      applicant: Prisma.$ApplicantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      examCycle: string
      prefDistrict1: string
      prefDistrict2: string
      prefDistrict3: string
      needsGroundFloor: boolean
      needsScribe: boolean
      feeWaiverEligible: boolean
      photoObjectKey: string | null
      photoSha256: string | null
      deptPreferences: Prisma.JsonValue
      status: $Enums.ApplicationStatus
      appliedAt: Date
    }, ExtArgs["result"]["application"]>
    composites: {}
  }

  type ApplicationGetPayload<S extends boolean | null | undefined | ApplicationDefaultArgs> = $Result.GetResult<Prisma.$ApplicationPayload, S>

  type ApplicationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApplicationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplicationCountAggregateInputType | true
    }

  export interface ApplicationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Application'], meta: { name: 'Application' } }
    /**
     * Find zero or one Application that matches the filter.
     * @param {ApplicationFindUniqueArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicationFindUniqueArgs>(args: SelectSubset<T, ApplicationFindUniqueArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Application that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApplicationFindUniqueOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicationFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Application that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicationFindFirstArgs>(args?: SelectSubset<T, ApplicationFindFirstArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Application that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicationFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Applications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Applications
     * const applications = await prisma.application.findMany()
     * 
     * // Get first 10 Applications
     * const applications = await prisma.application.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applicationWithIdOnly = await prisma.application.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplicationFindManyArgs>(args?: SelectSubset<T, ApplicationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Application.
     * @param {ApplicationCreateArgs} args - Arguments to create a Application.
     * @example
     * // Create one Application
     * const Application = await prisma.application.create({
     *   data: {
     *     // ... data to create a Application
     *   }
     * })
     * 
     */
    create<T extends ApplicationCreateArgs>(args: SelectSubset<T, ApplicationCreateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Applications.
     * @param {ApplicationCreateManyArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicationCreateManyArgs>(args?: SelectSubset<T, ApplicationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Applications and returns the data saved in the database.
     * @param {ApplicationCreateManyAndReturnArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Applications and only return the `id`
     * const applicationWithIdOnly = await prisma.application.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicationCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Application.
     * @param {ApplicationDeleteArgs} args - Arguments to delete one Application.
     * @example
     * // Delete one Application
     * const Application = await prisma.application.delete({
     *   where: {
     *     // ... filter to delete one Application
     *   }
     * })
     * 
     */
    delete<T extends ApplicationDeleteArgs>(args: SelectSubset<T, ApplicationDeleteArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Application.
     * @param {ApplicationUpdateArgs} args - Arguments to update one Application.
     * @example
     * // Update one Application
     * const application = await prisma.application.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicationUpdateArgs>(args: SelectSubset<T, ApplicationUpdateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Applications.
     * @param {ApplicationDeleteManyArgs} args - Arguments to filter Applications to delete.
     * @example
     * // Delete a few Applications
     * const { count } = await prisma.application.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicationDeleteManyArgs>(args?: SelectSubset<T, ApplicationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Applications
     * const application = await prisma.application.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicationUpdateManyArgs>(args: SelectSubset<T, ApplicationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applications and returns the data updated in the database.
     * @param {ApplicationUpdateManyAndReturnArgs} args - Arguments to update many Applications.
     * @example
     * // Update many Applications
     * const application = await prisma.application.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Applications and only return the `id`
     * const applicationWithIdOnly = await prisma.application.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ApplicationUpdateManyAndReturnArgs>(args: SelectSubset<T, ApplicationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Application.
     * @param {ApplicationUpsertArgs} args - Arguments to update or create a Application.
     * @example
     * // Update or create a Application
     * const application = await prisma.application.upsert({
     *   create: {
     *     // ... data to create a Application
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Application we want to update
     *   }
     * })
     */
    upsert<T extends ApplicationUpsertArgs>(args: SelectSubset<T, ApplicationUpsertArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationCountArgs} args - Arguments to filter Applications to count.
     * @example
     * // Count the number of Applications
     * const count = await prisma.application.count({
     *   where: {
     *     // ... the filter for the Applications we want to count
     *   }
     * })
    **/
    count<T extends ApplicationCountArgs>(
      args?: Subset<T, ApplicationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplicationAggregateArgs>(args: Subset<T, ApplicationAggregateArgs>): Prisma.PrismaPromise<GetApplicationAggregateType<T>>

    /**
     * Group by Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplicationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicationGroupByArgs['orderBy'] }
        : { orderBy?: ApplicationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplicationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Application model
   */
  readonly fields: ApplicationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Application.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    applicant<T extends ApplicantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ApplicantDefaultArgs<ExtArgs>>): Prisma__ApplicantClient<$Result.GetResult<Prisma.$ApplicantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Application model
   */
  interface ApplicationFieldRefs {
    readonly id: FieldRef<"Application", 'String'>
    readonly applicantId: FieldRef<"Application", 'String'>
    readonly examCycle: FieldRef<"Application", 'String'>
    readonly prefDistrict1: FieldRef<"Application", 'String'>
    readonly prefDistrict2: FieldRef<"Application", 'String'>
    readonly prefDistrict3: FieldRef<"Application", 'String'>
    readonly needsGroundFloor: FieldRef<"Application", 'Boolean'>
    readonly needsScribe: FieldRef<"Application", 'Boolean'>
    readonly feeWaiverEligible: FieldRef<"Application", 'Boolean'>
    readonly photoObjectKey: FieldRef<"Application", 'String'>
    readonly photoSha256: FieldRef<"Application", 'String'>
    readonly deptPreferences: FieldRef<"Application", 'Json'>
    readonly status: FieldRef<"Application", 'ApplicationStatus'>
    readonly appliedAt: FieldRef<"Application", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Application findUnique
   */
  export type ApplicationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findUniqueOrThrow
   */
  export type ApplicationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findFirst
   */
  export type ApplicationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findFirstOrThrow
   */
  export type ApplicationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findMany
   */
  export type ApplicationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Applications to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application create
   */
  export type ApplicationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to create a Application.
     */
    data: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
  }

  /**
   * Application createMany
   */
  export type ApplicationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Application createManyAndReturn
   */
  export type ApplicationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Application update
   */
  export type ApplicationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to update a Application.
     */
    data: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
    /**
     * Choose, which Application to update.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application updateMany
   */
  export type ApplicationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Applications.
     */
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyInput>
    /**
     * Filter which Applications to update
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to update.
     */
    limit?: number
  }

  /**
   * Application updateManyAndReturn
   */
  export type ApplicationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * The data used to update Applications.
     */
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyInput>
    /**
     * Filter which Applications to update
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Application upsert
   */
  export type ApplicationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The filter to search for the Application to update in case it exists.
     */
    where: ApplicationWhereUniqueInput
    /**
     * In case the Application found by the `where` argument doesn't exist, create a new Application with this data.
     */
    create: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
    /**
     * In case the Application was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
  }

  /**
   * Application delete
   */
  export type ApplicationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter which Application to delete.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application deleteMany
   */
  export type ApplicationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Applications to delete
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to delete.
     */
    limit?: number
  }

  /**
   * Application without action
   */
  export type ApplicationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
  }


  /**
   * Model FeeObligation
   */

  export type AggregateFeeObligation = {
    _count: FeeObligationCountAggregateOutputType | null
    _avg: FeeObligationAvgAggregateOutputType | null
    _sum: FeeObligationSumAggregateOutputType | null
    _min: FeeObligationMinAggregateOutputType | null
    _max: FeeObligationMaxAggregateOutputType | null
  }

  export type FeeObligationAvgAggregateOutputType = {
    amountPaise: number | null
  }

  export type FeeObligationSumAggregateOutputType = {
    amountPaise: number | null
  }

  export type FeeObligationMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    obligationType: $Enums.ObligationType | null
    referenceId: string | null
    amountPaise: number | null
    status: $Enums.ObligationStatus | null
    settledAttemptId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FeeObligationMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    obligationType: $Enums.ObligationType | null
    referenceId: string | null
    amountPaise: number | null
    status: $Enums.ObligationStatus | null
    settledAttemptId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FeeObligationCountAggregateOutputType = {
    id: number
    applicantId: number
    obligationType: number
    referenceId: number
    amountPaise: number
    status: number
    settledAttemptId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FeeObligationAvgAggregateInputType = {
    amountPaise?: true
  }

  export type FeeObligationSumAggregateInputType = {
    amountPaise?: true
  }

  export type FeeObligationMinAggregateInputType = {
    id?: true
    applicantId?: true
    obligationType?: true
    referenceId?: true
    amountPaise?: true
    status?: true
    settledAttemptId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FeeObligationMaxAggregateInputType = {
    id?: true
    applicantId?: true
    obligationType?: true
    referenceId?: true
    amountPaise?: true
    status?: true
    settledAttemptId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FeeObligationCountAggregateInputType = {
    id?: true
    applicantId?: true
    obligationType?: true
    referenceId?: true
    amountPaise?: true
    status?: true
    settledAttemptId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FeeObligationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeeObligation to aggregate.
     */
    where?: FeeObligationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeObligations to fetch.
     */
    orderBy?: FeeObligationOrderByWithRelationInput | FeeObligationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FeeObligationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeObligations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeObligations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FeeObligations
    **/
    _count?: true | FeeObligationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FeeObligationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FeeObligationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FeeObligationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FeeObligationMaxAggregateInputType
  }

  export type GetFeeObligationAggregateType<T extends FeeObligationAggregateArgs> = {
        [P in keyof T & keyof AggregateFeeObligation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFeeObligation[P]>
      : GetScalarType<T[P], AggregateFeeObligation[P]>
  }




  export type FeeObligationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FeeObligationWhereInput
    orderBy?: FeeObligationOrderByWithAggregationInput | FeeObligationOrderByWithAggregationInput[]
    by: FeeObligationScalarFieldEnum[] | FeeObligationScalarFieldEnum
    having?: FeeObligationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FeeObligationCountAggregateInputType | true
    _avg?: FeeObligationAvgAggregateInputType
    _sum?: FeeObligationSumAggregateInputType
    _min?: FeeObligationMinAggregateInputType
    _max?: FeeObligationMaxAggregateInputType
  }

  export type FeeObligationGroupByOutputType = {
    id: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status: $Enums.ObligationStatus
    settledAttemptId: string | null
    createdAt: Date
    updatedAt: Date
    _count: FeeObligationCountAggregateOutputType | null
    _avg: FeeObligationAvgAggregateOutputType | null
    _sum: FeeObligationSumAggregateOutputType | null
    _min: FeeObligationMinAggregateOutputType | null
    _max: FeeObligationMaxAggregateOutputType | null
  }

  type GetFeeObligationGroupByPayload<T extends FeeObligationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FeeObligationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FeeObligationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FeeObligationGroupByOutputType[P]>
            : GetScalarType<T[P], FeeObligationGroupByOutputType[P]>
        }
      >
    >


  export type FeeObligationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    obligationType?: boolean
    referenceId?: boolean
    amountPaise?: boolean
    status?: boolean
    settledAttemptId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    attempts?: boolean | FeeObligation$attemptsArgs<ExtArgs>
    refund?: boolean | FeeObligation$refundArgs<ExtArgs>
    _count?: boolean | FeeObligationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["feeObligation"]>

  export type FeeObligationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    obligationType?: boolean
    referenceId?: boolean
    amountPaise?: boolean
    status?: boolean
    settledAttemptId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["feeObligation"]>

  export type FeeObligationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    obligationType?: boolean
    referenceId?: boolean
    amountPaise?: boolean
    status?: boolean
    settledAttemptId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["feeObligation"]>

  export type FeeObligationSelectScalar = {
    id?: boolean
    applicantId?: boolean
    obligationType?: boolean
    referenceId?: boolean
    amountPaise?: boolean
    status?: boolean
    settledAttemptId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FeeObligationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "obligationType" | "referenceId" | "amountPaise" | "status" | "settledAttemptId" | "createdAt" | "updatedAt", ExtArgs["result"]["feeObligation"]>
  export type FeeObligationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attempts?: boolean | FeeObligation$attemptsArgs<ExtArgs>
    refund?: boolean | FeeObligation$refundArgs<ExtArgs>
    _count?: boolean | FeeObligationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FeeObligationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type FeeObligationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FeeObligationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FeeObligation"
    objects: {
      attempts: Prisma.$PaymentAttemptPayload<ExtArgs>[]
      refund: Prisma.$RefundRecordPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      obligationType: $Enums.ObligationType
      referenceId: string
      amountPaise: number
      status: $Enums.ObligationStatus
      settledAttemptId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["feeObligation"]>
    composites: {}
  }

  type FeeObligationGetPayload<S extends boolean | null | undefined | FeeObligationDefaultArgs> = $Result.GetResult<Prisma.$FeeObligationPayload, S>

  type FeeObligationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FeeObligationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FeeObligationCountAggregateInputType | true
    }

  export interface FeeObligationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FeeObligation'], meta: { name: 'FeeObligation' } }
    /**
     * Find zero or one FeeObligation that matches the filter.
     * @param {FeeObligationFindUniqueArgs} args - Arguments to find a FeeObligation
     * @example
     * // Get one FeeObligation
     * const feeObligation = await prisma.feeObligation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FeeObligationFindUniqueArgs>(args: SelectSubset<T, FeeObligationFindUniqueArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FeeObligation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FeeObligationFindUniqueOrThrowArgs} args - Arguments to find a FeeObligation
     * @example
     * // Get one FeeObligation
     * const feeObligation = await prisma.feeObligation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FeeObligationFindUniqueOrThrowArgs>(args: SelectSubset<T, FeeObligationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeeObligation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationFindFirstArgs} args - Arguments to find a FeeObligation
     * @example
     * // Get one FeeObligation
     * const feeObligation = await prisma.feeObligation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FeeObligationFindFirstArgs>(args?: SelectSubset<T, FeeObligationFindFirstArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeeObligation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationFindFirstOrThrowArgs} args - Arguments to find a FeeObligation
     * @example
     * // Get one FeeObligation
     * const feeObligation = await prisma.feeObligation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FeeObligationFindFirstOrThrowArgs>(args?: SelectSubset<T, FeeObligationFindFirstOrThrowArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FeeObligations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FeeObligations
     * const feeObligations = await prisma.feeObligation.findMany()
     * 
     * // Get first 10 FeeObligations
     * const feeObligations = await prisma.feeObligation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const feeObligationWithIdOnly = await prisma.feeObligation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FeeObligationFindManyArgs>(args?: SelectSubset<T, FeeObligationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FeeObligation.
     * @param {FeeObligationCreateArgs} args - Arguments to create a FeeObligation.
     * @example
     * // Create one FeeObligation
     * const FeeObligation = await prisma.feeObligation.create({
     *   data: {
     *     // ... data to create a FeeObligation
     *   }
     * })
     * 
     */
    create<T extends FeeObligationCreateArgs>(args: SelectSubset<T, FeeObligationCreateArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FeeObligations.
     * @param {FeeObligationCreateManyArgs} args - Arguments to create many FeeObligations.
     * @example
     * // Create many FeeObligations
     * const feeObligation = await prisma.feeObligation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FeeObligationCreateManyArgs>(args?: SelectSubset<T, FeeObligationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FeeObligations and returns the data saved in the database.
     * @param {FeeObligationCreateManyAndReturnArgs} args - Arguments to create many FeeObligations.
     * @example
     * // Create many FeeObligations
     * const feeObligation = await prisma.feeObligation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FeeObligations and only return the `id`
     * const feeObligationWithIdOnly = await prisma.feeObligation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FeeObligationCreateManyAndReturnArgs>(args?: SelectSubset<T, FeeObligationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FeeObligation.
     * @param {FeeObligationDeleteArgs} args - Arguments to delete one FeeObligation.
     * @example
     * // Delete one FeeObligation
     * const FeeObligation = await prisma.feeObligation.delete({
     *   where: {
     *     // ... filter to delete one FeeObligation
     *   }
     * })
     * 
     */
    delete<T extends FeeObligationDeleteArgs>(args: SelectSubset<T, FeeObligationDeleteArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FeeObligation.
     * @param {FeeObligationUpdateArgs} args - Arguments to update one FeeObligation.
     * @example
     * // Update one FeeObligation
     * const feeObligation = await prisma.feeObligation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FeeObligationUpdateArgs>(args: SelectSubset<T, FeeObligationUpdateArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FeeObligations.
     * @param {FeeObligationDeleteManyArgs} args - Arguments to filter FeeObligations to delete.
     * @example
     * // Delete a few FeeObligations
     * const { count } = await prisma.feeObligation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FeeObligationDeleteManyArgs>(args?: SelectSubset<T, FeeObligationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeeObligations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FeeObligations
     * const feeObligation = await prisma.feeObligation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FeeObligationUpdateManyArgs>(args: SelectSubset<T, FeeObligationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeeObligations and returns the data updated in the database.
     * @param {FeeObligationUpdateManyAndReturnArgs} args - Arguments to update many FeeObligations.
     * @example
     * // Update many FeeObligations
     * const feeObligation = await prisma.feeObligation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FeeObligations and only return the `id`
     * const feeObligationWithIdOnly = await prisma.feeObligation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FeeObligationUpdateManyAndReturnArgs>(args: SelectSubset<T, FeeObligationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FeeObligation.
     * @param {FeeObligationUpsertArgs} args - Arguments to update or create a FeeObligation.
     * @example
     * // Update or create a FeeObligation
     * const feeObligation = await prisma.feeObligation.upsert({
     *   create: {
     *     // ... data to create a FeeObligation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FeeObligation we want to update
     *   }
     * })
     */
    upsert<T extends FeeObligationUpsertArgs>(args: SelectSubset<T, FeeObligationUpsertArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FeeObligations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationCountArgs} args - Arguments to filter FeeObligations to count.
     * @example
     * // Count the number of FeeObligations
     * const count = await prisma.feeObligation.count({
     *   where: {
     *     // ... the filter for the FeeObligations we want to count
     *   }
     * })
    **/
    count<T extends FeeObligationCountArgs>(
      args?: Subset<T, FeeObligationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FeeObligationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FeeObligation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FeeObligationAggregateArgs>(args: Subset<T, FeeObligationAggregateArgs>): Prisma.PrismaPromise<GetFeeObligationAggregateType<T>>

    /**
     * Group by FeeObligation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeObligationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FeeObligationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FeeObligationGroupByArgs['orderBy'] }
        : { orderBy?: FeeObligationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FeeObligationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFeeObligationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FeeObligation model
   */
  readonly fields: FeeObligationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FeeObligation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FeeObligationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    attempts<T extends FeeObligation$attemptsArgs<ExtArgs> = {}>(args?: Subset<T, FeeObligation$attemptsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    refund<T extends FeeObligation$refundArgs<ExtArgs> = {}>(args?: Subset<T, FeeObligation$refundArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FeeObligation model
   */
  interface FeeObligationFieldRefs {
    readonly id: FieldRef<"FeeObligation", 'String'>
    readonly applicantId: FieldRef<"FeeObligation", 'String'>
    readonly obligationType: FieldRef<"FeeObligation", 'ObligationType'>
    readonly referenceId: FieldRef<"FeeObligation", 'String'>
    readonly amountPaise: FieldRef<"FeeObligation", 'Int'>
    readonly status: FieldRef<"FeeObligation", 'ObligationStatus'>
    readonly settledAttemptId: FieldRef<"FeeObligation", 'String'>
    readonly createdAt: FieldRef<"FeeObligation", 'DateTime'>
    readonly updatedAt: FieldRef<"FeeObligation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FeeObligation findUnique
   */
  export type FeeObligationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter, which FeeObligation to fetch.
     */
    where: FeeObligationWhereUniqueInput
  }

  /**
   * FeeObligation findUniqueOrThrow
   */
  export type FeeObligationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter, which FeeObligation to fetch.
     */
    where: FeeObligationWhereUniqueInput
  }

  /**
   * FeeObligation findFirst
   */
  export type FeeObligationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter, which FeeObligation to fetch.
     */
    where?: FeeObligationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeObligations to fetch.
     */
    orderBy?: FeeObligationOrderByWithRelationInput | FeeObligationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeeObligations.
     */
    cursor?: FeeObligationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeObligations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeObligations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeeObligations.
     */
    distinct?: FeeObligationScalarFieldEnum | FeeObligationScalarFieldEnum[]
  }

  /**
   * FeeObligation findFirstOrThrow
   */
  export type FeeObligationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter, which FeeObligation to fetch.
     */
    where?: FeeObligationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeObligations to fetch.
     */
    orderBy?: FeeObligationOrderByWithRelationInput | FeeObligationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeeObligations.
     */
    cursor?: FeeObligationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeObligations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeObligations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeeObligations.
     */
    distinct?: FeeObligationScalarFieldEnum | FeeObligationScalarFieldEnum[]
  }

  /**
   * FeeObligation findMany
   */
  export type FeeObligationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter, which FeeObligations to fetch.
     */
    where?: FeeObligationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeObligations to fetch.
     */
    orderBy?: FeeObligationOrderByWithRelationInput | FeeObligationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FeeObligations.
     */
    cursor?: FeeObligationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeObligations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeObligations.
     */
    skip?: number
    distinct?: FeeObligationScalarFieldEnum | FeeObligationScalarFieldEnum[]
  }

  /**
   * FeeObligation create
   */
  export type FeeObligationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * The data needed to create a FeeObligation.
     */
    data: XOR<FeeObligationCreateInput, FeeObligationUncheckedCreateInput>
  }

  /**
   * FeeObligation createMany
   */
  export type FeeObligationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FeeObligations.
     */
    data: FeeObligationCreateManyInput | FeeObligationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FeeObligation createManyAndReturn
   */
  export type FeeObligationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * The data used to create many FeeObligations.
     */
    data: FeeObligationCreateManyInput | FeeObligationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FeeObligation update
   */
  export type FeeObligationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * The data needed to update a FeeObligation.
     */
    data: XOR<FeeObligationUpdateInput, FeeObligationUncheckedUpdateInput>
    /**
     * Choose, which FeeObligation to update.
     */
    where: FeeObligationWhereUniqueInput
  }

  /**
   * FeeObligation updateMany
   */
  export type FeeObligationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FeeObligations.
     */
    data: XOR<FeeObligationUpdateManyMutationInput, FeeObligationUncheckedUpdateManyInput>
    /**
     * Filter which FeeObligations to update
     */
    where?: FeeObligationWhereInput
    /**
     * Limit how many FeeObligations to update.
     */
    limit?: number
  }

  /**
   * FeeObligation updateManyAndReturn
   */
  export type FeeObligationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * The data used to update FeeObligations.
     */
    data: XOR<FeeObligationUpdateManyMutationInput, FeeObligationUncheckedUpdateManyInput>
    /**
     * Filter which FeeObligations to update
     */
    where?: FeeObligationWhereInput
    /**
     * Limit how many FeeObligations to update.
     */
    limit?: number
  }

  /**
   * FeeObligation upsert
   */
  export type FeeObligationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * The filter to search for the FeeObligation to update in case it exists.
     */
    where: FeeObligationWhereUniqueInput
    /**
     * In case the FeeObligation found by the `where` argument doesn't exist, create a new FeeObligation with this data.
     */
    create: XOR<FeeObligationCreateInput, FeeObligationUncheckedCreateInput>
    /**
     * In case the FeeObligation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FeeObligationUpdateInput, FeeObligationUncheckedUpdateInput>
  }

  /**
   * FeeObligation delete
   */
  export type FeeObligationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
    /**
     * Filter which FeeObligation to delete.
     */
    where: FeeObligationWhereUniqueInput
  }

  /**
   * FeeObligation deleteMany
   */
  export type FeeObligationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeeObligations to delete
     */
    where?: FeeObligationWhereInput
    /**
     * Limit how many FeeObligations to delete.
     */
    limit?: number
  }

  /**
   * FeeObligation.attempts
   */
  export type FeeObligation$attemptsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    where?: PaymentAttemptWhereInput
    orderBy?: PaymentAttemptOrderByWithRelationInput | PaymentAttemptOrderByWithRelationInput[]
    cursor?: PaymentAttemptWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentAttemptScalarFieldEnum | PaymentAttemptScalarFieldEnum[]
  }

  /**
   * FeeObligation.refund
   */
  export type FeeObligation$refundArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    where?: RefundRecordWhereInput
  }

  /**
   * FeeObligation without action
   */
  export type FeeObligationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeObligation
     */
    select?: FeeObligationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeObligation
     */
    omit?: FeeObligationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeObligationInclude<ExtArgs> | null
  }


  /**
   * Model PaymentAttempt
   */

  export type AggregatePaymentAttempt = {
    _count: PaymentAttemptCountAggregateOutputType | null
    _avg: PaymentAttemptAvgAggregateOutputType | null
    _sum: PaymentAttemptSumAggregateOutputType | null
    _min: PaymentAttemptMinAggregateOutputType | null
    _max: PaymentAttemptMaxAggregateOutputType | null
  }

  export type PaymentAttemptAvgAggregateOutputType = {
    amountPaise: number | null
  }

  export type PaymentAttemptSumAggregateOutputType = {
    amountPaise: number | null
  }

  export type PaymentAttemptMinAggregateOutputType = {
    id: string | null
    obligationId: string | null
    idempotencyKey: string | null
    gatewayOrderId: string | null
    gatewayTxnId: string | null
    amountPaise: number | null
    status: $Enums.AttemptStatus | null
    lastQueriedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentAttemptMaxAggregateOutputType = {
    id: string | null
    obligationId: string | null
    idempotencyKey: string | null
    gatewayOrderId: string | null
    gatewayTxnId: string | null
    amountPaise: number | null
    status: $Enums.AttemptStatus | null
    lastQueriedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PaymentAttemptCountAggregateOutputType = {
    id: number
    obligationId: number
    idempotencyKey: number
    gatewayOrderId: number
    gatewayTxnId: number
    amountPaise: number
    status: number
    lastQueriedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PaymentAttemptAvgAggregateInputType = {
    amountPaise?: true
  }

  export type PaymentAttemptSumAggregateInputType = {
    amountPaise?: true
  }

  export type PaymentAttemptMinAggregateInputType = {
    id?: true
    obligationId?: true
    idempotencyKey?: true
    gatewayOrderId?: true
    gatewayTxnId?: true
    amountPaise?: true
    status?: true
    lastQueriedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentAttemptMaxAggregateInputType = {
    id?: true
    obligationId?: true
    idempotencyKey?: true
    gatewayOrderId?: true
    gatewayTxnId?: true
    amountPaise?: true
    status?: true
    lastQueriedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PaymentAttemptCountAggregateInputType = {
    id?: true
    obligationId?: true
    idempotencyKey?: true
    gatewayOrderId?: true
    gatewayTxnId?: true
    amountPaise?: true
    status?: true
    lastQueriedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PaymentAttemptAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAttempt to aggregate.
     */
    where?: PaymentAttemptWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAttempts to fetch.
     */
    orderBy?: PaymentAttemptOrderByWithRelationInput | PaymentAttemptOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentAttemptWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAttempts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAttempts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentAttempts
    **/
    _count?: true | PaymentAttemptCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAttemptAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentAttemptSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentAttemptMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentAttemptMaxAggregateInputType
  }

  export type GetPaymentAttemptAggregateType<T extends PaymentAttemptAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentAttempt]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentAttempt[P]>
      : GetScalarType<T[P], AggregatePaymentAttempt[P]>
  }




  export type PaymentAttemptGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentAttemptWhereInput
    orderBy?: PaymentAttemptOrderByWithAggregationInput | PaymentAttemptOrderByWithAggregationInput[]
    by: PaymentAttemptScalarFieldEnum[] | PaymentAttemptScalarFieldEnum
    having?: PaymentAttemptScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentAttemptCountAggregateInputType | true
    _avg?: PaymentAttemptAvgAggregateInputType
    _sum?: PaymentAttemptSumAggregateInputType
    _min?: PaymentAttemptMinAggregateInputType
    _max?: PaymentAttemptMaxAggregateInputType
  }

  export type PaymentAttemptGroupByOutputType = {
    id: string
    obligationId: string
    idempotencyKey: string
    gatewayOrderId: string | null
    gatewayTxnId: string | null
    amountPaise: number
    status: $Enums.AttemptStatus
    lastQueriedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: PaymentAttemptCountAggregateOutputType | null
    _avg: PaymentAttemptAvgAggregateOutputType | null
    _sum: PaymentAttemptSumAggregateOutputType | null
    _min: PaymentAttemptMinAggregateOutputType | null
    _max: PaymentAttemptMaxAggregateOutputType | null
  }

  type GetPaymentAttemptGroupByPayload<T extends PaymentAttemptGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentAttemptGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentAttemptGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentAttemptGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentAttemptGroupByOutputType[P]>
        }
      >
    >


  export type PaymentAttemptSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    idempotencyKey?: boolean
    gatewayOrderId?: boolean
    gatewayTxnId?: boolean
    amountPaise?: boolean
    status?: boolean
    lastQueriedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAttempt"]>

  export type PaymentAttemptSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    idempotencyKey?: boolean
    gatewayOrderId?: boolean
    gatewayTxnId?: boolean
    amountPaise?: boolean
    status?: boolean
    lastQueriedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAttempt"]>

  export type PaymentAttemptSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    idempotencyKey?: boolean
    gatewayOrderId?: boolean
    gatewayTxnId?: boolean
    amountPaise?: boolean
    status?: boolean
    lastQueriedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["paymentAttempt"]>

  export type PaymentAttemptSelectScalar = {
    id?: boolean
    obligationId?: boolean
    idempotencyKey?: boolean
    gatewayOrderId?: boolean
    gatewayTxnId?: boolean
    amountPaise?: boolean
    status?: boolean
    lastQueriedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PaymentAttemptOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "obligationId" | "idempotencyKey" | "gatewayOrderId" | "gatewayTxnId" | "amountPaise" | "status" | "lastQueriedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["paymentAttempt"]>
  export type PaymentAttemptInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }
  export type PaymentAttemptIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }
  export type PaymentAttemptIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }

  export type $PaymentAttemptPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentAttempt"
    objects: {
      obligation: Prisma.$FeeObligationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      obligationId: string
      idempotencyKey: string
      gatewayOrderId: string | null
      gatewayTxnId: string | null
      amountPaise: number
      status: $Enums.AttemptStatus
      lastQueriedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["paymentAttempt"]>
    composites: {}
  }

  type PaymentAttemptGetPayload<S extends boolean | null | undefined | PaymentAttemptDefaultArgs> = $Result.GetResult<Prisma.$PaymentAttemptPayload, S>

  type PaymentAttemptCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentAttemptFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentAttemptCountAggregateInputType | true
    }

  export interface PaymentAttemptDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentAttempt'], meta: { name: 'PaymentAttempt' } }
    /**
     * Find zero or one PaymentAttempt that matches the filter.
     * @param {PaymentAttemptFindUniqueArgs} args - Arguments to find a PaymentAttempt
     * @example
     * // Get one PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentAttemptFindUniqueArgs>(args: SelectSubset<T, PaymentAttemptFindUniqueArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaymentAttempt that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentAttemptFindUniqueOrThrowArgs} args - Arguments to find a PaymentAttempt
     * @example
     * // Get one PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentAttemptFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentAttemptFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentAttempt that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptFindFirstArgs} args - Arguments to find a PaymentAttempt
     * @example
     * // Get one PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentAttemptFindFirstArgs>(args?: SelectSubset<T, PaymentAttemptFindFirstArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentAttempt that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptFindFirstOrThrowArgs} args - Arguments to find a PaymentAttempt
     * @example
     * // Get one PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentAttemptFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentAttemptFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaymentAttempts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentAttempts
     * const paymentAttempts = await prisma.paymentAttempt.findMany()
     * 
     * // Get first 10 PaymentAttempts
     * const paymentAttempts = await prisma.paymentAttempt.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentAttemptWithIdOnly = await prisma.paymentAttempt.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentAttemptFindManyArgs>(args?: SelectSubset<T, PaymentAttemptFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaymentAttempt.
     * @param {PaymentAttemptCreateArgs} args - Arguments to create a PaymentAttempt.
     * @example
     * // Create one PaymentAttempt
     * const PaymentAttempt = await prisma.paymentAttempt.create({
     *   data: {
     *     // ... data to create a PaymentAttempt
     *   }
     * })
     * 
     */
    create<T extends PaymentAttemptCreateArgs>(args: SelectSubset<T, PaymentAttemptCreateArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaymentAttempts.
     * @param {PaymentAttemptCreateManyArgs} args - Arguments to create many PaymentAttempts.
     * @example
     * // Create many PaymentAttempts
     * const paymentAttempt = await prisma.paymentAttempt.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentAttemptCreateManyArgs>(args?: SelectSubset<T, PaymentAttemptCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentAttempts and returns the data saved in the database.
     * @param {PaymentAttemptCreateManyAndReturnArgs} args - Arguments to create many PaymentAttempts.
     * @example
     * // Create many PaymentAttempts
     * const paymentAttempt = await prisma.paymentAttempt.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentAttempts and only return the `id`
     * const paymentAttemptWithIdOnly = await prisma.paymentAttempt.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentAttemptCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentAttemptCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaymentAttempt.
     * @param {PaymentAttemptDeleteArgs} args - Arguments to delete one PaymentAttempt.
     * @example
     * // Delete one PaymentAttempt
     * const PaymentAttempt = await prisma.paymentAttempt.delete({
     *   where: {
     *     // ... filter to delete one PaymentAttempt
     *   }
     * })
     * 
     */
    delete<T extends PaymentAttemptDeleteArgs>(args: SelectSubset<T, PaymentAttemptDeleteArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaymentAttempt.
     * @param {PaymentAttemptUpdateArgs} args - Arguments to update one PaymentAttempt.
     * @example
     * // Update one PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentAttemptUpdateArgs>(args: SelectSubset<T, PaymentAttemptUpdateArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaymentAttempts.
     * @param {PaymentAttemptDeleteManyArgs} args - Arguments to filter PaymentAttempts to delete.
     * @example
     * // Delete a few PaymentAttempts
     * const { count } = await prisma.paymentAttempt.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentAttemptDeleteManyArgs>(args?: SelectSubset<T, PaymentAttemptDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentAttempts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentAttempts
     * const paymentAttempt = await prisma.paymentAttempt.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentAttemptUpdateManyArgs>(args: SelectSubset<T, PaymentAttemptUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentAttempts and returns the data updated in the database.
     * @param {PaymentAttemptUpdateManyAndReturnArgs} args - Arguments to update many PaymentAttempts.
     * @example
     * // Update many PaymentAttempts
     * const paymentAttempt = await prisma.paymentAttempt.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaymentAttempts and only return the `id`
     * const paymentAttemptWithIdOnly = await prisma.paymentAttempt.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentAttemptUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentAttemptUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaymentAttempt.
     * @param {PaymentAttemptUpsertArgs} args - Arguments to update or create a PaymentAttempt.
     * @example
     * // Update or create a PaymentAttempt
     * const paymentAttempt = await prisma.paymentAttempt.upsert({
     *   create: {
     *     // ... data to create a PaymentAttempt
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentAttempt we want to update
     *   }
     * })
     */
    upsert<T extends PaymentAttemptUpsertArgs>(args: SelectSubset<T, PaymentAttemptUpsertArgs<ExtArgs>>): Prisma__PaymentAttemptClient<$Result.GetResult<Prisma.$PaymentAttemptPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaymentAttempts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptCountArgs} args - Arguments to filter PaymentAttempts to count.
     * @example
     * // Count the number of PaymentAttempts
     * const count = await prisma.paymentAttempt.count({
     *   where: {
     *     // ... the filter for the PaymentAttempts we want to count
     *   }
     * })
    **/
    count<T extends PaymentAttemptCountArgs>(
      args?: Subset<T, PaymentAttemptCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentAttemptCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentAttempt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentAttemptAggregateArgs>(args: Subset<T, PaymentAttemptAggregateArgs>): Prisma.PrismaPromise<GetPaymentAttemptAggregateType<T>>

    /**
     * Group by PaymentAttempt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAttemptGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentAttemptGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentAttemptGroupByArgs['orderBy'] }
        : { orderBy?: PaymentAttemptGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentAttemptGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentAttemptGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentAttempt model
   */
  readonly fields: PaymentAttemptFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentAttempt.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentAttemptClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    obligation<T extends FeeObligationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FeeObligationDefaultArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentAttempt model
   */
  interface PaymentAttemptFieldRefs {
    readonly id: FieldRef<"PaymentAttempt", 'String'>
    readonly obligationId: FieldRef<"PaymentAttempt", 'String'>
    readonly idempotencyKey: FieldRef<"PaymentAttempt", 'String'>
    readonly gatewayOrderId: FieldRef<"PaymentAttempt", 'String'>
    readonly gatewayTxnId: FieldRef<"PaymentAttempt", 'String'>
    readonly amountPaise: FieldRef<"PaymentAttempt", 'Int'>
    readonly status: FieldRef<"PaymentAttempt", 'AttemptStatus'>
    readonly lastQueriedAt: FieldRef<"PaymentAttempt", 'DateTime'>
    readonly createdAt: FieldRef<"PaymentAttempt", 'DateTime'>
    readonly updatedAt: FieldRef<"PaymentAttempt", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentAttempt findUnique
   */
  export type PaymentAttemptFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAttempt to fetch.
     */
    where: PaymentAttemptWhereUniqueInput
  }

  /**
   * PaymentAttempt findUniqueOrThrow
   */
  export type PaymentAttemptFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAttempt to fetch.
     */
    where: PaymentAttemptWhereUniqueInput
  }

  /**
   * PaymentAttempt findFirst
   */
  export type PaymentAttemptFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAttempt to fetch.
     */
    where?: PaymentAttemptWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAttempts to fetch.
     */
    orderBy?: PaymentAttemptOrderByWithRelationInput | PaymentAttemptOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAttempts.
     */
    cursor?: PaymentAttemptWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAttempts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAttempts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAttempts.
     */
    distinct?: PaymentAttemptScalarFieldEnum | PaymentAttemptScalarFieldEnum[]
  }

  /**
   * PaymentAttempt findFirstOrThrow
   */
  export type PaymentAttemptFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAttempt to fetch.
     */
    where?: PaymentAttemptWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAttempts to fetch.
     */
    orderBy?: PaymentAttemptOrderByWithRelationInput | PaymentAttemptOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentAttempts.
     */
    cursor?: PaymentAttemptWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAttempts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAttempts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentAttempts.
     */
    distinct?: PaymentAttemptScalarFieldEnum | PaymentAttemptScalarFieldEnum[]
  }

  /**
   * PaymentAttempt findMany
   */
  export type PaymentAttemptFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter, which PaymentAttempts to fetch.
     */
    where?: PaymentAttemptWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentAttempts to fetch.
     */
    orderBy?: PaymentAttemptOrderByWithRelationInput | PaymentAttemptOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentAttempts.
     */
    cursor?: PaymentAttemptWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentAttempts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentAttempts.
     */
    skip?: number
    distinct?: PaymentAttemptScalarFieldEnum | PaymentAttemptScalarFieldEnum[]
  }

  /**
   * PaymentAttempt create
   */
  export type PaymentAttemptCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * The data needed to create a PaymentAttempt.
     */
    data: XOR<PaymentAttemptCreateInput, PaymentAttemptUncheckedCreateInput>
  }

  /**
   * PaymentAttempt createMany
   */
  export type PaymentAttemptCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentAttempts.
     */
    data: PaymentAttemptCreateManyInput | PaymentAttemptCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentAttempt createManyAndReturn
   */
  export type PaymentAttemptCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * The data used to create many PaymentAttempts.
     */
    data: PaymentAttemptCreateManyInput | PaymentAttemptCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentAttempt update
   */
  export type PaymentAttemptUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * The data needed to update a PaymentAttempt.
     */
    data: XOR<PaymentAttemptUpdateInput, PaymentAttemptUncheckedUpdateInput>
    /**
     * Choose, which PaymentAttempt to update.
     */
    where: PaymentAttemptWhereUniqueInput
  }

  /**
   * PaymentAttempt updateMany
   */
  export type PaymentAttemptUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentAttempts.
     */
    data: XOR<PaymentAttemptUpdateManyMutationInput, PaymentAttemptUncheckedUpdateManyInput>
    /**
     * Filter which PaymentAttempts to update
     */
    where?: PaymentAttemptWhereInput
    /**
     * Limit how many PaymentAttempts to update.
     */
    limit?: number
  }

  /**
   * PaymentAttempt updateManyAndReturn
   */
  export type PaymentAttemptUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * The data used to update PaymentAttempts.
     */
    data: XOR<PaymentAttemptUpdateManyMutationInput, PaymentAttemptUncheckedUpdateManyInput>
    /**
     * Filter which PaymentAttempts to update
     */
    where?: PaymentAttemptWhereInput
    /**
     * Limit how many PaymentAttempts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PaymentAttempt upsert
   */
  export type PaymentAttemptUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * The filter to search for the PaymentAttempt to update in case it exists.
     */
    where: PaymentAttemptWhereUniqueInput
    /**
     * In case the PaymentAttempt found by the `where` argument doesn't exist, create a new PaymentAttempt with this data.
     */
    create: XOR<PaymentAttemptCreateInput, PaymentAttemptUncheckedCreateInput>
    /**
     * In case the PaymentAttempt was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentAttemptUpdateInput, PaymentAttemptUncheckedUpdateInput>
  }

  /**
   * PaymentAttempt delete
   */
  export type PaymentAttemptDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
    /**
     * Filter which PaymentAttempt to delete.
     */
    where: PaymentAttemptWhereUniqueInput
  }

  /**
   * PaymentAttempt deleteMany
   */
  export type PaymentAttemptDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentAttempts to delete
     */
    where?: PaymentAttemptWhereInput
    /**
     * Limit how many PaymentAttempts to delete.
     */
    limit?: number
  }

  /**
   * PaymentAttempt without action
   */
  export type PaymentAttemptDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentAttempt
     */
    select?: PaymentAttemptSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentAttempt
     */
    omit?: PaymentAttemptOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentAttemptInclude<ExtArgs> | null
  }


  /**
   * Model RefundRecord
   */

  export type AggregateRefundRecord = {
    _count: RefundRecordCountAggregateOutputType | null
    _avg: RefundRecordAvgAggregateOutputType | null
    _sum: RefundRecordSumAggregateOutputType | null
    _min: RefundRecordMinAggregateOutputType | null
    _max: RefundRecordMaxAggregateOutputType | null
  }

  export type RefundRecordAvgAggregateOutputType = {
    amountPaise: number | null
  }

  export type RefundRecordSumAggregateOutputType = {
    amountPaise: number | null
  }

  export type RefundRecordMinAggregateOutputType = {
    id: string | null
    obligationId: string | null
    attemptId: string | null
    refundIdempotencyKey: string | null
    gatewayRefundId: string | null
    amountPaise: number | null
    status: $Enums.RefundStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RefundRecordMaxAggregateOutputType = {
    id: string | null
    obligationId: string | null
    attemptId: string | null
    refundIdempotencyKey: string | null
    gatewayRefundId: string | null
    amountPaise: number | null
    status: $Enums.RefundStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RefundRecordCountAggregateOutputType = {
    id: number
    obligationId: number
    attemptId: number
    refundIdempotencyKey: number
    gatewayRefundId: number
    amountPaise: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RefundRecordAvgAggregateInputType = {
    amountPaise?: true
  }

  export type RefundRecordSumAggregateInputType = {
    amountPaise?: true
  }

  export type RefundRecordMinAggregateInputType = {
    id?: true
    obligationId?: true
    attemptId?: true
    refundIdempotencyKey?: true
    gatewayRefundId?: true
    amountPaise?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RefundRecordMaxAggregateInputType = {
    id?: true
    obligationId?: true
    attemptId?: true
    refundIdempotencyKey?: true
    gatewayRefundId?: true
    amountPaise?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RefundRecordCountAggregateInputType = {
    id?: true
    obligationId?: true
    attemptId?: true
    refundIdempotencyKey?: true
    gatewayRefundId?: true
    amountPaise?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RefundRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefundRecord to aggregate.
     */
    where?: RefundRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundRecords to fetch.
     */
    orderBy?: RefundRecordOrderByWithRelationInput | RefundRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefundRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefundRecords
    **/
    _count?: true | RefundRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RefundRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RefundRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefundRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefundRecordMaxAggregateInputType
  }

  export type GetRefundRecordAggregateType<T extends RefundRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateRefundRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefundRecord[P]>
      : GetScalarType<T[P], AggregateRefundRecord[P]>
  }




  export type RefundRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefundRecordWhereInput
    orderBy?: RefundRecordOrderByWithAggregationInput | RefundRecordOrderByWithAggregationInput[]
    by: RefundRecordScalarFieldEnum[] | RefundRecordScalarFieldEnum
    having?: RefundRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefundRecordCountAggregateInputType | true
    _avg?: RefundRecordAvgAggregateInputType
    _sum?: RefundRecordSumAggregateInputType
    _min?: RefundRecordMinAggregateInputType
    _max?: RefundRecordMaxAggregateInputType
  }

  export type RefundRecordGroupByOutputType = {
    id: string
    obligationId: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId: string | null
    amountPaise: number
    status: $Enums.RefundStatus
    createdAt: Date
    updatedAt: Date
    _count: RefundRecordCountAggregateOutputType | null
    _avg: RefundRecordAvgAggregateOutputType | null
    _sum: RefundRecordSumAggregateOutputType | null
    _min: RefundRecordMinAggregateOutputType | null
    _max: RefundRecordMaxAggregateOutputType | null
  }

  type GetRefundRecordGroupByPayload<T extends RefundRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefundRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefundRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefundRecordGroupByOutputType[P]>
            : GetScalarType<T[P], RefundRecordGroupByOutputType[P]>
        }
      >
    >


  export type RefundRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    attemptId?: boolean
    refundIdempotencyKey?: boolean
    gatewayRefundId?: boolean
    amountPaise?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refundRecord"]>

  export type RefundRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    attemptId?: boolean
    refundIdempotencyKey?: boolean
    gatewayRefundId?: boolean
    amountPaise?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refundRecord"]>

  export type RefundRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    obligationId?: boolean
    attemptId?: boolean
    refundIdempotencyKey?: boolean
    gatewayRefundId?: boolean
    amountPaise?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refundRecord"]>

  export type RefundRecordSelectScalar = {
    id?: boolean
    obligationId?: boolean
    attemptId?: boolean
    refundIdempotencyKey?: boolean
    gatewayRefundId?: boolean
    amountPaise?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RefundRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "obligationId" | "attemptId" | "refundIdempotencyKey" | "gatewayRefundId" | "amountPaise" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["refundRecord"]>
  export type RefundRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }
  export type RefundRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }
  export type RefundRecordIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    obligation?: boolean | FeeObligationDefaultArgs<ExtArgs>
  }

  export type $RefundRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefundRecord"
    objects: {
      obligation: Prisma.$FeeObligationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      obligationId: string
      attemptId: string
      refundIdempotencyKey: string
      gatewayRefundId: string | null
      amountPaise: number
      status: $Enums.RefundStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["refundRecord"]>
    composites: {}
  }

  type RefundRecordGetPayload<S extends boolean | null | undefined | RefundRecordDefaultArgs> = $Result.GetResult<Prisma.$RefundRecordPayload, S>

  type RefundRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RefundRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RefundRecordCountAggregateInputType | true
    }

  export interface RefundRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefundRecord'], meta: { name: 'RefundRecord' } }
    /**
     * Find zero or one RefundRecord that matches the filter.
     * @param {RefundRecordFindUniqueArgs} args - Arguments to find a RefundRecord
     * @example
     * // Get one RefundRecord
     * const refundRecord = await prisma.refundRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefundRecordFindUniqueArgs>(args: SelectSubset<T, RefundRecordFindUniqueArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RefundRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RefundRecordFindUniqueOrThrowArgs} args - Arguments to find a RefundRecord
     * @example
     * // Get one RefundRecord
     * const refundRecord = await prisma.refundRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefundRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, RefundRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefundRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordFindFirstArgs} args - Arguments to find a RefundRecord
     * @example
     * // Get one RefundRecord
     * const refundRecord = await prisma.refundRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefundRecordFindFirstArgs>(args?: SelectSubset<T, RefundRecordFindFirstArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefundRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordFindFirstOrThrowArgs} args - Arguments to find a RefundRecord
     * @example
     * // Get one RefundRecord
     * const refundRecord = await prisma.refundRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefundRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, RefundRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RefundRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefundRecords
     * const refundRecords = await prisma.refundRecord.findMany()
     * 
     * // Get first 10 RefundRecords
     * const refundRecords = await prisma.refundRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refundRecordWithIdOnly = await prisma.refundRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefundRecordFindManyArgs>(args?: SelectSubset<T, RefundRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RefundRecord.
     * @param {RefundRecordCreateArgs} args - Arguments to create a RefundRecord.
     * @example
     * // Create one RefundRecord
     * const RefundRecord = await prisma.refundRecord.create({
     *   data: {
     *     // ... data to create a RefundRecord
     *   }
     * })
     * 
     */
    create<T extends RefundRecordCreateArgs>(args: SelectSubset<T, RefundRecordCreateArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RefundRecords.
     * @param {RefundRecordCreateManyArgs} args - Arguments to create many RefundRecords.
     * @example
     * // Create many RefundRecords
     * const refundRecord = await prisma.refundRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefundRecordCreateManyArgs>(args?: SelectSubset<T, RefundRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefundRecords and returns the data saved in the database.
     * @param {RefundRecordCreateManyAndReturnArgs} args - Arguments to create many RefundRecords.
     * @example
     * // Create many RefundRecords
     * const refundRecord = await prisma.refundRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefundRecords and only return the `id`
     * const refundRecordWithIdOnly = await prisma.refundRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefundRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, RefundRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RefundRecord.
     * @param {RefundRecordDeleteArgs} args - Arguments to delete one RefundRecord.
     * @example
     * // Delete one RefundRecord
     * const RefundRecord = await prisma.refundRecord.delete({
     *   where: {
     *     // ... filter to delete one RefundRecord
     *   }
     * })
     * 
     */
    delete<T extends RefundRecordDeleteArgs>(args: SelectSubset<T, RefundRecordDeleteArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RefundRecord.
     * @param {RefundRecordUpdateArgs} args - Arguments to update one RefundRecord.
     * @example
     * // Update one RefundRecord
     * const refundRecord = await prisma.refundRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefundRecordUpdateArgs>(args: SelectSubset<T, RefundRecordUpdateArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RefundRecords.
     * @param {RefundRecordDeleteManyArgs} args - Arguments to filter RefundRecords to delete.
     * @example
     * // Delete a few RefundRecords
     * const { count } = await prisma.refundRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefundRecordDeleteManyArgs>(args?: SelectSubset<T, RefundRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefundRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefundRecords
     * const refundRecord = await prisma.refundRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefundRecordUpdateManyArgs>(args: SelectSubset<T, RefundRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefundRecords and returns the data updated in the database.
     * @param {RefundRecordUpdateManyAndReturnArgs} args - Arguments to update many RefundRecords.
     * @example
     * // Update many RefundRecords
     * const refundRecord = await prisma.refundRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RefundRecords and only return the `id`
     * const refundRecordWithIdOnly = await prisma.refundRecord.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RefundRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, RefundRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RefundRecord.
     * @param {RefundRecordUpsertArgs} args - Arguments to update or create a RefundRecord.
     * @example
     * // Update or create a RefundRecord
     * const refundRecord = await prisma.refundRecord.upsert({
     *   create: {
     *     // ... data to create a RefundRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefundRecord we want to update
     *   }
     * })
     */
    upsert<T extends RefundRecordUpsertArgs>(args: SelectSubset<T, RefundRecordUpsertArgs<ExtArgs>>): Prisma__RefundRecordClient<$Result.GetResult<Prisma.$RefundRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RefundRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordCountArgs} args - Arguments to filter RefundRecords to count.
     * @example
     * // Count the number of RefundRecords
     * const count = await prisma.refundRecord.count({
     *   where: {
     *     // ... the filter for the RefundRecords we want to count
     *   }
     * })
    **/
    count<T extends RefundRecordCountArgs>(
      args?: Subset<T, RefundRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefundRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefundRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RefundRecordAggregateArgs>(args: Subset<T, RefundRecordAggregateArgs>): Prisma.PrismaPromise<GetRefundRecordAggregateType<T>>

    /**
     * Group by RefundRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RefundRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefundRecordGroupByArgs['orderBy'] }
        : { orderBy?: RefundRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RefundRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefundRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefundRecord model
   */
  readonly fields: RefundRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefundRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefundRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    obligation<T extends FeeObligationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FeeObligationDefaultArgs<ExtArgs>>): Prisma__FeeObligationClient<$Result.GetResult<Prisma.$FeeObligationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RefundRecord model
   */
  interface RefundRecordFieldRefs {
    readonly id: FieldRef<"RefundRecord", 'String'>
    readonly obligationId: FieldRef<"RefundRecord", 'String'>
    readonly attemptId: FieldRef<"RefundRecord", 'String'>
    readonly refundIdempotencyKey: FieldRef<"RefundRecord", 'String'>
    readonly gatewayRefundId: FieldRef<"RefundRecord", 'String'>
    readonly amountPaise: FieldRef<"RefundRecord", 'Int'>
    readonly status: FieldRef<"RefundRecord", 'RefundStatus'>
    readonly createdAt: FieldRef<"RefundRecord", 'DateTime'>
    readonly updatedAt: FieldRef<"RefundRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefundRecord findUnique
   */
  export type RefundRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter, which RefundRecord to fetch.
     */
    where: RefundRecordWhereUniqueInput
  }

  /**
   * RefundRecord findUniqueOrThrow
   */
  export type RefundRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter, which RefundRecord to fetch.
     */
    where: RefundRecordWhereUniqueInput
  }

  /**
   * RefundRecord findFirst
   */
  export type RefundRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter, which RefundRecord to fetch.
     */
    where?: RefundRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundRecords to fetch.
     */
    orderBy?: RefundRecordOrderByWithRelationInput | RefundRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefundRecords.
     */
    cursor?: RefundRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefundRecords.
     */
    distinct?: RefundRecordScalarFieldEnum | RefundRecordScalarFieldEnum[]
  }

  /**
   * RefundRecord findFirstOrThrow
   */
  export type RefundRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter, which RefundRecord to fetch.
     */
    where?: RefundRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundRecords to fetch.
     */
    orderBy?: RefundRecordOrderByWithRelationInput | RefundRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefundRecords.
     */
    cursor?: RefundRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefundRecords.
     */
    distinct?: RefundRecordScalarFieldEnum | RefundRecordScalarFieldEnum[]
  }

  /**
   * RefundRecord findMany
   */
  export type RefundRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter, which RefundRecords to fetch.
     */
    where?: RefundRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefundRecords to fetch.
     */
    orderBy?: RefundRecordOrderByWithRelationInput | RefundRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefundRecords.
     */
    cursor?: RefundRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefundRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefundRecords.
     */
    skip?: number
    distinct?: RefundRecordScalarFieldEnum | RefundRecordScalarFieldEnum[]
  }

  /**
   * RefundRecord create
   */
  export type RefundRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a RefundRecord.
     */
    data: XOR<RefundRecordCreateInput, RefundRecordUncheckedCreateInput>
  }

  /**
   * RefundRecord createMany
   */
  export type RefundRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefundRecords.
     */
    data: RefundRecordCreateManyInput | RefundRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefundRecord createManyAndReturn
   */
  export type RefundRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * The data used to create many RefundRecords.
     */
    data: RefundRecordCreateManyInput | RefundRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefundRecord update
   */
  export type RefundRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a RefundRecord.
     */
    data: XOR<RefundRecordUpdateInput, RefundRecordUncheckedUpdateInput>
    /**
     * Choose, which RefundRecord to update.
     */
    where: RefundRecordWhereUniqueInput
  }

  /**
   * RefundRecord updateMany
   */
  export type RefundRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefundRecords.
     */
    data: XOR<RefundRecordUpdateManyMutationInput, RefundRecordUncheckedUpdateManyInput>
    /**
     * Filter which RefundRecords to update
     */
    where?: RefundRecordWhereInput
    /**
     * Limit how many RefundRecords to update.
     */
    limit?: number
  }

  /**
   * RefundRecord updateManyAndReturn
   */
  export type RefundRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * The data used to update RefundRecords.
     */
    data: XOR<RefundRecordUpdateManyMutationInput, RefundRecordUncheckedUpdateManyInput>
    /**
     * Filter which RefundRecords to update
     */
    where?: RefundRecordWhereInput
    /**
     * Limit how many RefundRecords to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefundRecord upsert
   */
  export type RefundRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the RefundRecord to update in case it exists.
     */
    where: RefundRecordWhereUniqueInput
    /**
     * In case the RefundRecord found by the `where` argument doesn't exist, create a new RefundRecord with this data.
     */
    create: XOR<RefundRecordCreateInput, RefundRecordUncheckedCreateInput>
    /**
     * In case the RefundRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefundRecordUpdateInput, RefundRecordUncheckedUpdateInput>
  }

  /**
   * RefundRecord delete
   */
  export type RefundRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
    /**
     * Filter which RefundRecord to delete.
     */
    where: RefundRecordWhereUniqueInput
  }

  /**
   * RefundRecord deleteMany
   */
  export type RefundRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefundRecords to delete
     */
    where?: RefundRecordWhereInput
    /**
     * Limit how many RefundRecords to delete.
     */
    limit?: number
  }

  /**
   * RefundRecord without action
   */
  export type RefundRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundRecord
     */
    select?: RefundRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefundRecord
     */
    omit?: RefundRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefundRecordInclude<ExtArgs> | null
  }


  /**
   * Model PaymentGatewayEvent
   */

  export type AggregatePaymentGatewayEvent = {
    _count: PaymentGatewayEventCountAggregateOutputType | null
    _min: PaymentGatewayEventMinAggregateOutputType | null
    _max: PaymentGatewayEventMaxAggregateOutputType | null
  }

  export type PaymentGatewayEventMinAggregateOutputType = {
    id: string | null
    attemptId: string | null
    source: string | null
    gatewayTxnId: string | null
    rawStatus: string | null
    receivedAt: Date | null
  }

  export type PaymentGatewayEventMaxAggregateOutputType = {
    id: string | null
    attemptId: string | null
    source: string | null
    gatewayTxnId: string | null
    rawStatus: string | null
    receivedAt: Date | null
  }

  export type PaymentGatewayEventCountAggregateOutputType = {
    id: number
    attemptId: number
    source: number
    gatewayTxnId: number
    rawStatus: number
    payloadJson: number
    receivedAt: number
    _all: number
  }


  export type PaymentGatewayEventMinAggregateInputType = {
    id?: true
    attemptId?: true
    source?: true
    gatewayTxnId?: true
    rawStatus?: true
    receivedAt?: true
  }

  export type PaymentGatewayEventMaxAggregateInputType = {
    id?: true
    attemptId?: true
    source?: true
    gatewayTxnId?: true
    rawStatus?: true
    receivedAt?: true
  }

  export type PaymentGatewayEventCountAggregateInputType = {
    id?: true
    attemptId?: true
    source?: true
    gatewayTxnId?: true
    rawStatus?: true
    payloadJson?: true
    receivedAt?: true
    _all?: true
  }

  export type PaymentGatewayEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentGatewayEvent to aggregate.
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: PaymentGatewayEventOrderByWithRelationInput | PaymentGatewayEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentGatewayEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaymentGatewayEvents
    **/
    _count?: true | PaymentGatewayEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentGatewayEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentGatewayEventMaxAggregateInputType
  }

  export type GetPaymentGatewayEventAggregateType<T extends PaymentGatewayEventAggregateArgs> = {
        [P in keyof T & keyof AggregatePaymentGatewayEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaymentGatewayEvent[P]>
      : GetScalarType<T[P], AggregatePaymentGatewayEvent[P]>
  }




  export type PaymentGatewayEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentGatewayEventWhereInput
    orderBy?: PaymentGatewayEventOrderByWithAggregationInput | PaymentGatewayEventOrderByWithAggregationInput[]
    by: PaymentGatewayEventScalarFieldEnum[] | PaymentGatewayEventScalarFieldEnum
    having?: PaymentGatewayEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentGatewayEventCountAggregateInputType | true
    _min?: PaymentGatewayEventMinAggregateInputType
    _max?: PaymentGatewayEventMaxAggregateInputType
  }

  export type PaymentGatewayEventGroupByOutputType = {
    id: string
    attemptId: string | null
    source: string
    gatewayTxnId: string | null
    rawStatus: string
    payloadJson: JsonValue
    receivedAt: Date
    _count: PaymentGatewayEventCountAggregateOutputType | null
    _min: PaymentGatewayEventMinAggregateOutputType | null
    _max: PaymentGatewayEventMaxAggregateOutputType | null
  }

  type GetPaymentGatewayEventGroupByPayload<T extends PaymentGatewayEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentGatewayEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentGatewayEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentGatewayEventGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentGatewayEventGroupByOutputType[P]>
        }
      >
    >


  export type PaymentGatewayEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attemptId?: boolean
    source?: boolean
    gatewayTxnId?: boolean
    rawStatus?: boolean
    payloadJson?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["paymentGatewayEvent"]>

  export type PaymentGatewayEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attemptId?: boolean
    source?: boolean
    gatewayTxnId?: boolean
    rawStatus?: boolean
    payloadJson?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["paymentGatewayEvent"]>

  export type PaymentGatewayEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attemptId?: boolean
    source?: boolean
    gatewayTxnId?: boolean
    rawStatus?: boolean
    payloadJson?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["paymentGatewayEvent"]>

  export type PaymentGatewayEventSelectScalar = {
    id?: boolean
    attemptId?: boolean
    source?: boolean
    gatewayTxnId?: boolean
    rawStatus?: boolean
    payloadJson?: boolean
    receivedAt?: boolean
  }

  export type PaymentGatewayEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "attemptId" | "source" | "gatewayTxnId" | "rawStatus" | "payloadJson" | "receivedAt", ExtArgs["result"]["paymentGatewayEvent"]>

  export type $PaymentGatewayEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaymentGatewayEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      attemptId: string | null
      source: string
      gatewayTxnId: string | null
      rawStatus: string
      payloadJson: Prisma.JsonValue
      receivedAt: Date
    }, ExtArgs["result"]["paymentGatewayEvent"]>
    composites: {}
  }

  type PaymentGatewayEventGetPayload<S extends boolean | null | undefined | PaymentGatewayEventDefaultArgs> = $Result.GetResult<Prisma.$PaymentGatewayEventPayload, S>

  type PaymentGatewayEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentGatewayEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentGatewayEventCountAggregateInputType | true
    }

  export interface PaymentGatewayEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaymentGatewayEvent'], meta: { name: 'PaymentGatewayEvent' } }
    /**
     * Find zero or one PaymentGatewayEvent that matches the filter.
     * @param {PaymentGatewayEventFindUniqueArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentGatewayEventFindUniqueArgs>(args: SelectSubset<T, PaymentGatewayEventFindUniqueArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaymentGatewayEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentGatewayEventFindUniqueOrThrowArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentGatewayEventFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentGatewayEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindFirstArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentGatewayEventFindFirstArgs>(args?: SelectSubset<T, PaymentGatewayEventFindFirstArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaymentGatewayEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindFirstOrThrowArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentGatewayEventFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaymentGatewayEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentGatewayEvents
     * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany()
     * 
     * // Get first 10 PaymentGatewayEvents
     * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentGatewayEventWithIdOnly = await prisma.paymentGatewayEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentGatewayEventFindManyArgs>(args?: SelectSubset<T, PaymentGatewayEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaymentGatewayEvent.
     * @param {PaymentGatewayEventCreateArgs} args - Arguments to create a PaymentGatewayEvent.
     * @example
     * // Create one PaymentGatewayEvent
     * const PaymentGatewayEvent = await prisma.paymentGatewayEvent.create({
     *   data: {
     *     // ... data to create a PaymentGatewayEvent
     *   }
     * })
     * 
     */
    create<T extends PaymentGatewayEventCreateArgs>(args: SelectSubset<T, PaymentGatewayEventCreateArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaymentGatewayEvents.
     * @param {PaymentGatewayEventCreateManyArgs} args - Arguments to create many PaymentGatewayEvents.
     * @example
     * // Create many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentGatewayEventCreateManyArgs>(args?: SelectSubset<T, PaymentGatewayEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaymentGatewayEvents and returns the data saved in the database.
     * @param {PaymentGatewayEventCreateManyAndReturnArgs} args - Arguments to create many PaymentGatewayEvents.
     * @example
     * // Create many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaymentGatewayEvents and only return the `id`
     * const paymentGatewayEventWithIdOnly = await prisma.paymentGatewayEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentGatewayEventCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentGatewayEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaymentGatewayEvent.
     * @param {PaymentGatewayEventDeleteArgs} args - Arguments to delete one PaymentGatewayEvent.
     * @example
     * // Delete one PaymentGatewayEvent
     * const PaymentGatewayEvent = await prisma.paymentGatewayEvent.delete({
     *   where: {
     *     // ... filter to delete one PaymentGatewayEvent
     *   }
     * })
     * 
     */
    delete<T extends PaymentGatewayEventDeleteArgs>(args: SelectSubset<T, PaymentGatewayEventDeleteArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaymentGatewayEvent.
     * @param {PaymentGatewayEventUpdateArgs} args - Arguments to update one PaymentGatewayEvent.
     * @example
     * // Update one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentGatewayEventUpdateArgs>(args: SelectSubset<T, PaymentGatewayEventUpdateArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaymentGatewayEvents.
     * @param {PaymentGatewayEventDeleteManyArgs} args - Arguments to filter PaymentGatewayEvents to delete.
     * @example
     * // Delete a few PaymentGatewayEvents
     * const { count } = await prisma.paymentGatewayEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentGatewayEventDeleteManyArgs>(args?: SelectSubset<T, PaymentGatewayEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentGatewayEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentGatewayEventUpdateManyArgs>(args: SelectSubset<T, PaymentGatewayEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaymentGatewayEvents and returns the data updated in the database.
     * @param {PaymentGatewayEventUpdateManyAndReturnArgs} args - Arguments to update many PaymentGatewayEvents.
     * @example
     * // Update many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaymentGatewayEvents and only return the `id`
     * const paymentGatewayEventWithIdOnly = await prisma.paymentGatewayEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PaymentGatewayEventUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentGatewayEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaymentGatewayEvent.
     * @param {PaymentGatewayEventUpsertArgs} args - Arguments to update or create a PaymentGatewayEvent.
     * @example
     * // Update or create a PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.upsert({
     *   create: {
     *     // ... data to create a PaymentGatewayEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentGatewayEvent we want to update
     *   }
     * })
     */
    upsert<T extends PaymentGatewayEventUpsertArgs>(args: SelectSubset<T, PaymentGatewayEventUpsertArgs<ExtArgs>>): Prisma__PaymentGatewayEventClient<$Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaymentGatewayEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventCountArgs} args - Arguments to filter PaymentGatewayEvents to count.
     * @example
     * // Count the number of PaymentGatewayEvents
     * const count = await prisma.paymentGatewayEvent.count({
     *   where: {
     *     // ... the filter for the PaymentGatewayEvents we want to count
     *   }
     * })
    **/
    count<T extends PaymentGatewayEventCountArgs>(
      args?: Subset<T, PaymentGatewayEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentGatewayEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaymentGatewayEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PaymentGatewayEventAggregateArgs>(args: Subset<T, PaymentGatewayEventAggregateArgs>): Prisma.PrismaPromise<GetPaymentGatewayEventAggregateType<T>>

    /**
     * Group by PaymentGatewayEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PaymentGatewayEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentGatewayEventGroupByArgs['orderBy'] }
        : { orderBy?: PaymentGatewayEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PaymentGatewayEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGatewayEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaymentGatewayEvent model
   */
  readonly fields: PaymentGatewayEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaymentGatewayEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentGatewayEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PaymentGatewayEvent model
   */
  interface PaymentGatewayEventFieldRefs {
    readonly id: FieldRef<"PaymentGatewayEvent", 'String'>
    readonly attemptId: FieldRef<"PaymentGatewayEvent", 'String'>
    readonly source: FieldRef<"PaymentGatewayEvent", 'String'>
    readonly gatewayTxnId: FieldRef<"PaymentGatewayEvent", 'String'>
    readonly rawStatus: FieldRef<"PaymentGatewayEvent", 'String'>
    readonly payloadJson: FieldRef<"PaymentGatewayEvent", 'Json'>
    readonly receivedAt: FieldRef<"PaymentGatewayEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaymentGatewayEvent findUnique
   */
  export type PaymentGatewayEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where: PaymentGatewayEventWhereUniqueInput
  }

  /**
   * PaymentGatewayEvent findUniqueOrThrow
   */
  export type PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where: PaymentGatewayEventWhereUniqueInput
  }

  /**
   * PaymentGatewayEvent findFirst
   */
  export type PaymentGatewayEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: PaymentGatewayEventOrderByWithRelationInput | PaymentGatewayEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentGatewayEvents.
     */
    cursor?: PaymentGatewayEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentGatewayEvents.
     */
    distinct?: PaymentGatewayEventScalarFieldEnum | PaymentGatewayEventScalarFieldEnum[]
  }

  /**
   * PaymentGatewayEvent findFirstOrThrow
   */
  export type PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: PaymentGatewayEventOrderByWithRelationInput | PaymentGatewayEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaymentGatewayEvents.
     */
    cursor?: PaymentGatewayEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaymentGatewayEvents.
     */
    distinct?: PaymentGatewayEventScalarFieldEnum | PaymentGatewayEventScalarFieldEnum[]
  }

  /**
   * PaymentGatewayEvent findMany
   */
  export type PaymentGatewayEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter, which PaymentGatewayEvents to fetch.
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: PaymentGatewayEventOrderByWithRelationInput | PaymentGatewayEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaymentGatewayEvents.
     */
    cursor?: PaymentGatewayEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number
    distinct?: PaymentGatewayEventScalarFieldEnum | PaymentGatewayEventScalarFieldEnum[]
  }

  /**
   * PaymentGatewayEvent create
   */
  export type PaymentGatewayEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * The data needed to create a PaymentGatewayEvent.
     */
    data: XOR<PaymentGatewayEventCreateInput, PaymentGatewayEventUncheckedCreateInput>
  }

  /**
   * PaymentGatewayEvent createMany
   */
  export type PaymentGatewayEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentGatewayEvents.
     */
    data: PaymentGatewayEventCreateManyInput | PaymentGatewayEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentGatewayEvent createManyAndReturn
   */
  export type PaymentGatewayEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * The data used to create many PaymentGatewayEvents.
     */
    data: PaymentGatewayEventCreateManyInput | PaymentGatewayEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaymentGatewayEvent update
   */
  export type PaymentGatewayEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * The data needed to update a PaymentGatewayEvent.
     */
    data: XOR<PaymentGatewayEventUpdateInput, PaymentGatewayEventUncheckedUpdateInput>
    /**
     * Choose, which PaymentGatewayEvent to update.
     */
    where: PaymentGatewayEventWhereUniqueInput
  }

  /**
   * PaymentGatewayEvent updateMany
   */
  export type PaymentGatewayEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentGatewayEvents.
     */
    data: XOR<PaymentGatewayEventUpdateManyMutationInput, PaymentGatewayEventUncheckedUpdateManyInput>
    /**
     * Filter which PaymentGatewayEvents to update
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * Limit how many PaymentGatewayEvents to update.
     */
    limit?: number
  }

  /**
   * PaymentGatewayEvent updateManyAndReturn
   */
  export type PaymentGatewayEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * The data used to update PaymentGatewayEvents.
     */
    data: XOR<PaymentGatewayEventUpdateManyMutationInput, PaymentGatewayEventUncheckedUpdateManyInput>
    /**
     * Filter which PaymentGatewayEvents to update
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * Limit how many PaymentGatewayEvents to update.
     */
    limit?: number
  }

  /**
   * PaymentGatewayEvent upsert
   */
  export type PaymentGatewayEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * The filter to search for the PaymentGatewayEvent to update in case it exists.
     */
    where: PaymentGatewayEventWhereUniqueInput
    /**
     * In case the PaymentGatewayEvent found by the `where` argument doesn't exist, create a new PaymentGatewayEvent with this data.
     */
    create: XOR<PaymentGatewayEventCreateInput, PaymentGatewayEventUncheckedCreateInput>
    /**
     * In case the PaymentGatewayEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentGatewayEventUpdateInput, PaymentGatewayEventUncheckedUpdateInput>
  }

  /**
   * PaymentGatewayEvent delete
   */
  export type PaymentGatewayEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
    /**
     * Filter which PaymentGatewayEvent to delete.
     */
    where: PaymentGatewayEventWhereUniqueInput
  }

  /**
   * PaymentGatewayEvent deleteMany
   */
  export type PaymentGatewayEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentGatewayEvents to delete
     */
    where?: PaymentGatewayEventWhereInput
    /**
     * Limit how many PaymentGatewayEvents to delete.
     */
    limit?: number
  }

  /**
   * PaymentGatewayEvent without action
   */
  export type PaymentGatewayEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: PaymentGatewayEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: PaymentGatewayEventOmit<ExtArgs> | null
  }


  /**
   * Model SystemClockState
   */

  export type AggregateSystemClockState = {
    _count: SystemClockStateCountAggregateOutputType | null
    _avg: SystemClockStateAvgAggregateOutputType | null
    _sum: SystemClockStateSumAggregateOutputType | null
    _min: SystemClockStateMinAggregateOutputType | null
    _max: SystemClockStateMaxAggregateOutputType | null
  }

  export type SystemClockStateAvgAggregateOutputType = {
    id: number | null
    offsetMs: number | null
  }

  export type SystemClockStateSumAggregateOutputType = {
    id: number | null
    offsetMs: bigint | null
  }

  export type SystemClockStateMinAggregateOutputType = {
    id: number | null
    mode: $Enums.ClockMode | null
    offsetMs: bigint | null
    frozenAt: Date | null
    updatedAt: Date | null
  }

  export type SystemClockStateMaxAggregateOutputType = {
    id: number | null
    mode: $Enums.ClockMode | null
    offsetMs: bigint | null
    frozenAt: Date | null
    updatedAt: Date | null
  }

  export type SystemClockStateCountAggregateOutputType = {
    id: number
    mode: number
    offsetMs: number
    frozenAt: number
    updatedAt: number
    _all: number
  }


  export type SystemClockStateAvgAggregateInputType = {
    id?: true
    offsetMs?: true
  }

  export type SystemClockStateSumAggregateInputType = {
    id?: true
    offsetMs?: true
  }

  export type SystemClockStateMinAggregateInputType = {
    id?: true
    mode?: true
    offsetMs?: true
    frozenAt?: true
    updatedAt?: true
  }

  export type SystemClockStateMaxAggregateInputType = {
    id?: true
    mode?: true
    offsetMs?: true
    frozenAt?: true
    updatedAt?: true
  }

  export type SystemClockStateCountAggregateInputType = {
    id?: true
    mode?: true
    offsetMs?: true
    frozenAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SystemClockStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemClockState to aggregate.
     */
    where?: SystemClockStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemClockStates to fetch.
     */
    orderBy?: SystemClockStateOrderByWithRelationInput | SystemClockStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemClockStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemClockStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemClockStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemClockStates
    **/
    _count?: true | SystemClockStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SystemClockStateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SystemClockStateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemClockStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemClockStateMaxAggregateInputType
  }

  export type GetSystemClockStateAggregateType<T extends SystemClockStateAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemClockState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemClockState[P]>
      : GetScalarType<T[P], AggregateSystemClockState[P]>
  }




  export type SystemClockStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemClockStateWhereInput
    orderBy?: SystemClockStateOrderByWithAggregationInput | SystemClockStateOrderByWithAggregationInput[]
    by: SystemClockStateScalarFieldEnum[] | SystemClockStateScalarFieldEnum
    having?: SystemClockStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemClockStateCountAggregateInputType | true
    _avg?: SystemClockStateAvgAggregateInputType
    _sum?: SystemClockStateSumAggregateInputType
    _min?: SystemClockStateMinAggregateInputType
    _max?: SystemClockStateMaxAggregateInputType
  }

  export type SystemClockStateGroupByOutputType = {
    id: number
    mode: $Enums.ClockMode
    offsetMs: bigint
    frozenAt: Date | null
    updatedAt: Date
    _count: SystemClockStateCountAggregateOutputType | null
    _avg: SystemClockStateAvgAggregateOutputType | null
    _sum: SystemClockStateSumAggregateOutputType | null
    _min: SystemClockStateMinAggregateOutputType | null
    _max: SystemClockStateMaxAggregateOutputType | null
  }

  type GetSystemClockStateGroupByPayload<T extends SystemClockStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemClockStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemClockStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemClockStateGroupByOutputType[P]>
            : GetScalarType<T[P], SystemClockStateGroupByOutputType[P]>
        }
      >
    >


  export type SystemClockStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mode?: boolean
    offsetMs?: boolean
    frozenAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemClockState"]>

  export type SystemClockStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mode?: boolean
    offsetMs?: boolean
    frozenAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemClockState"]>

  export type SystemClockStateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mode?: boolean
    offsetMs?: boolean
    frozenAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemClockState"]>

  export type SystemClockStateSelectScalar = {
    id?: boolean
    mode?: boolean
    offsetMs?: boolean
    frozenAt?: boolean
    updatedAt?: boolean
  }

  export type SystemClockStateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "mode" | "offsetMs" | "frozenAt" | "updatedAt", ExtArgs["result"]["systemClockState"]>

  export type $SystemClockStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemClockState"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      mode: $Enums.ClockMode
      offsetMs: bigint
      frozenAt: Date | null
      updatedAt: Date
    }, ExtArgs["result"]["systemClockState"]>
    composites: {}
  }

  type SystemClockStateGetPayload<S extends boolean | null | undefined | SystemClockStateDefaultArgs> = $Result.GetResult<Prisma.$SystemClockStatePayload, S>

  type SystemClockStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SystemClockStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SystemClockStateCountAggregateInputType | true
    }

  export interface SystemClockStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemClockState'], meta: { name: 'SystemClockState' } }
    /**
     * Find zero or one SystemClockState that matches the filter.
     * @param {SystemClockStateFindUniqueArgs} args - Arguments to find a SystemClockState
     * @example
     * // Get one SystemClockState
     * const systemClockState = await prisma.systemClockState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemClockStateFindUniqueArgs>(args: SelectSubset<T, SystemClockStateFindUniqueArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SystemClockState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SystemClockStateFindUniqueOrThrowArgs} args - Arguments to find a SystemClockState
     * @example
     * // Get one SystemClockState
     * const systemClockState = await prisma.systemClockState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemClockStateFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemClockStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemClockState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateFindFirstArgs} args - Arguments to find a SystemClockState
     * @example
     * // Get one SystemClockState
     * const systemClockState = await prisma.systemClockState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemClockStateFindFirstArgs>(args?: SelectSubset<T, SystemClockStateFindFirstArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SystemClockState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateFindFirstOrThrowArgs} args - Arguments to find a SystemClockState
     * @example
     * // Get one SystemClockState
     * const systemClockState = await prisma.systemClockState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemClockStateFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemClockStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SystemClockStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemClockStates
     * const systemClockStates = await prisma.systemClockState.findMany()
     * 
     * // Get first 10 SystemClockStates
     * const systemClockStates = await prisma.systemClockState.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemClockStateWithIdOnly = await prisma.systemClockState.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemClockStateFindManyArgs>(args?: SelectSubset<T, SystemClockStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SystemClockState.
     * @param {SystemClockStateCreateArgs} args - Arguments to create a SystemClockState.
     * @example
     * // Create one SystemClockState
     * const SystemClockState = await prisma.systemClockState.create({
     *   data: {
     *     // ... data to create a SystemClockState
     *   }
     * })
     * 
     */
    create<T extends SystemClockStateCreateArgs>(args: SelectSubset<T, SystemClockStateCreateArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SystemClockStates.
     * @param {SystemClockStateCreateManyArgs} args - Arguments to create many SystemClockStates.
     * @example
     * // Create many SystemClockStates
     * const systemClockState = await prisma.systemClockState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemClockStateCreateManyArgs>(args?: SelectSubset<T, SystemClockStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemClockStates and returns the data saved in the database.
     * @param {SystemClockStateCreateManyAndReturnArgs} args - Arguments to create many SystemClockStates.
     * @example
     * // Create many SystemClockStates
     * const systemClockState = await prisma.systemClockState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemClockStates and only return the `id`
     * const systemClockStateWithIdOnly = await prisma.systemClockState.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemClockStateCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemClockStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SystemClockState.
     * @param {SystemClockStateDeleteArgs} args - Arguments to delete one SystemClockState.
     * @example
     * // Delete one SystemClockState
     * const SystemClockState = await prisma.systemClockState.delete({
     *   where: {
     *     // ... filter to delete one SystemClockState
     *   }
     * })
     * 
     */
    delete<T extends SystemClockStateDeleteArgs>(args: SelectSubset<T, SystemClockStateDeleteArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SystemClockState.
     * @param {SystemClockStateUpdateArgs} args - Arguments to update one SystemClockState.
     * @example
     * // Update one SystemClockState
     * const systemClockState = await prisma.systemClockState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemClockStateUpdateArgs>(args: SelectSubset<T, SystemClockStateUpdateArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SystemClockStates.
     * @param {SystemClockStateDeleteManyArgs} args - Arguments to filter SystemClockStates to delete.
     * @example
     * // Delete a few SystemClockStates
     * const { count } = await prisma.systemClockState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemClockStateDeleteManyArgs>(args?: SelectSubset<T, SystemClockStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemClockStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemClockStates
     * const systemClockState = await prisma.systemClockState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemClockStateUpdateManyArgs>(args: SelectSubset<T, SystemClockStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemClockStates and returns the data updated in the database.
     * @param {SystemClockStateUpdateManyAndReturnArgs} args - Arguments to update many SystemClockStates.
     * @example
     * // Update many SystemClockStates
     * const systemClockState = await prisma.systemClockState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SystemClockStates and only return the `id`
     * const systemClockStateWithIdOnly = await prisma.systemClockState.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SystemClockStateUpdateManyAndReturnArgs>(args: SelectSubset<T, SystemClockStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SystemClockState.
     * @param {SystemClockStateUpsertArgs} args - Arguments to update or create a SystemClockState.
     * @example
     * // Update or create a SystemClockState
     * const systemClockState = await prisma.systemClockState.upsert({
     *   create: {
     *     // ... data to create a SystemClockState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemClockState we want to update
     *   }
     * })
     */
    upsert<T extends SystemClockStateUpsertArgs>(args: SelectSubset<T, SystemClockStateUpsertArgs<ExtArgs>>): Prisma__SystemClockStateClient<$Result.GetResult<Prisma.$SystemClockStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SystemClockStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateCountArgs} args - Arguments to filter SystemClockStates to count.
     * @example
     * // Count the number of SystemClockStates
     * const count = await prisma.systemClockState.count({
     *   where: {
     *     // ... the filter for the SystemClockStates we want to count
     *   }
     * })
    **/
    count<T extends SystemClockStateCountArgs>(
      args?: Subset<T, SystemClockStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemClockStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemClockState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SystemClockStateAggregateArgs>(args: Subset<T, SystemClockStateAggregateArgs>): Prisma.PrismaPromise<GetSystemClockStateAggregateType<T>>

    /**
     * Group by SystemClockState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemClockStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SystemClockStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemClockStateGroupByArgs['orderBy'] }
        : { orderBy?: SystemClockStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SystemClockStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemClockStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemClockState model
   */
  readonly fields: SystemClockStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemClockState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemClockStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SystemClockState model
   */
  interface SystemClockStateFieldRefs {
    readonly id: FieldRef<"SystemClockState", 'Int'>
    readonly mode: FieldRef<"SystemClockState", 'ClockMode'>
    readonly offsetMs: FieldRef<"SystemClockState", 'BigInt'>
    readonly frozenAt: FieldRef<"SystemClockState", 'DateTime'>
    readonly updatedAt: FieldRef<"SystemClockState", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SystemClockState findUnique
   */
  export type SystemClockStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter, which SystemClockState to fetch.
     */
    where: SystemClockStateWhereUniqueInput
  }

  /**
   * SystemClockState findUniqueOrThrow
   */
  export type SystemClockStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter, which SystemClockState to fetch.
     */
    where: SystemClockStateWhereUniqueInput
  }

  /**
   * SystemClockState findFirst
   */
  export type SystemClockStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter, which SystemClockState to fetch.
     */
    where?: SystemClockStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemClockStates to fetch.
     */
    orderBy?: SystemClockStateOrderByWithRelationInput | SystemClockStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemClockStates.
     */
    cursor?: SystemClockStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemClockStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemClockStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemClockStates.
     */
    distinct?: SystemClockStateScalarFieldEnum | SystemClockStateScalarFieldEnum[]
  }

  /**
   * SystemClockState findFirstOrThrow
   */
  export type SystemClockStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter, which SystemClockState to fetch.
     */
    where?: SystemClockStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemClockStates to fetch.
     */
    orderBy?: SystemClockStateOrderByWithRelationInput | SystemClockStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemClockStates.
     */
    cursor?: SystemClockStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemClockStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemClockStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemClockStates.
     */
    distinct?: SystemClockStateScalarFieldEnum | SystemClockStateScalarFieldEnum[]
  }

  /**
   * SystemClockState findMany
   */
  export type SystemClockStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter, which SystemClockStates to fetch.
     */
    where?: SystemClockStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemClockStates to fetch.
     */
    orderBy?: SystemClockStateOrderByWithRelationInput | SystemClockStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemClockStates.
     */
    cursor?: SystemClockStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemClockStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemClockStates.
     */
    skip?: number
    distinct?: SystemClockStateScalarFieldEnum | SystemClockStateScalarFieldEnum[]
  }

  /**
   * SystemClockState create
   */
  export type SystemClockStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * The data needed to create a SystemClockState.
     */
    data: XOR<SystemClockStateCreateInput, SystemClockStateUncheckedCreateInput>
  }

  /**
   * SystemClockState createMany
   */
  export type SystemClockStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemClockStates.
     */
    data: SystemClockStateCreateManyInput | SystemClockStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemClockState createManyAndReturn
   */
  export type SystemClockStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * The data used to create many SystemClockStates.
     */
    data: SystemClockStateCreateManyInput | SystemClockStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SystemClockState update
   */
  export type SystemClockStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * The data needed to update a SystemClockState.
     */
    data: XOR<SystemClockStateUpdateInput, SystemClockStateUncheckedUpdateInput>
    /**
     * Choose, which SystemClockState to update.
     */
    where: SystemClockStateWhereUniqueInput
  }

  /**
   * SystemClockState updateMany
   */
  export type SystemClockStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemClockStates.
     */
    data: XOR<SystemClockStateUpdateManyMutationInput, SystemClockStateUncheckedUpdateManyInput>
    /**
     * Filter which SystemClockStates to update
     */
    where?: SystemClockStateWhereInput
    /**
     * Limit how many SystemClockStates to update.
     */
    limit?: number
  }

  /**
   * SystemClockState updateManyAndReturn
   */
  export type SystemClockStateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * The data used to update SystemClockStates.
     */
    data: XOR<SystemClockStateUpdateManyMutationInput, SystemClockStateUncheckedUpdateManyInput>
    /**
     * Filter which SystemClockStates to update
     */
    where?: SystemClockStateWhereInput
    /**
     * Limit how many SystemClockStates to update.
     */
    limit?: number
  }

  /**
   * SystemClockState upsert
   */
  export type SystemClockStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * The filter to search for the SystemClockState to update in case it exists.
     */
    where: SystemClockStateWhereUniqueInput
    /**
     * In case the SystemClockState found by the `where` argument doesn't exist, create a new SystemClockState with this data.
     */
    create: XOR<SystemClockStateCreateInput, SystemClockStateUncheckedCreateInput>
    /**
     * In case the SystemClockState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemClockStateUpdateInput, SystemClockStateUncheckedUpdateInput>
  }

  /**
   * SystemClockState delete
   */
  export type SystemClockStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
    /**
     * Filter which SystemClockState to delete.
     */
    where: SystemClockStateWhereUniqueInput
  }

  /**
   * SystemClockState deleteMany
   */
  export type SystemClockStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemClockStates to delete
     */
    where?: SystemClockStateWhereInput
    /**
     * Limit how many SystemClockStates to delete.
     */
    limit?: number
  }

  /**
   * SystemClockState without action
   */
  export type SystemClockStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemClockState
     */
    select?: SystemClockStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SystemClockState
     */
    omit?: SystemClockStateOmit<ExtArgs> | null
  }


  /**
   * Model OutboxEvent
   */

  export type AggregateOutboxEvent = {
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  export type OutboxEventAvgAggregateOutputType = {
    schemaVersion: number | null
    aggregateSeq: number | null
  }

  export type OutboxEventSumAggregateOutputType = {
    schemaVersion: number | null
    aggregateSeq: bigint | null
  }

  export type OutboxEventMinAggregateOutputType = {
    id: string | null
    eventType: string | null
    schemaVersion: number | null
    aggregateType: string | null
    aggregateId: string | null
    aggregateSeq: bigint | null
    correlationId: string | null
    causationId: string | null
    status: $Enums.OutboxStatus | null
    occurredAt: Date | null
    publishedAt: Date | null
  }

  export type OutboxEventMaxAggregateOutputType = {
    id: string | null
    eventType: string | null
    schemaVersion: number | null
    aggregateType: string | null
    aggregateId: string | null
    aggregateSeq: bigint | null
    correlationId: string | null
    causationId: string | null
    status: $Enums.OutboxStatus | null
    occurredAt: Date | null
    publishedAt: Date | null
  }

  export type OutboxEventCountAggregateOutputType = {
    id: number
    eventType: number
    schemaVersion: number
    aggregateType: number
    aggregateId: number
    aggregateSeq: number
    correlationId: number
    causationId: number
    payloadJson: number
    status: number
    occurredAt: number
    publishedAt: number
    _all: number
  }


  export type OutboxEventAvgAggregateInputType = {
    schemaVersion?: true
    aggregateSeq?: true
  }

  export type OutboxEventSumAggregateInputType = {
    schemaVersion?: true
    aggregateSeq?: true
  }

  export type OutboxEventMinAggregateInputType = {
    id?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    causationId?: true
    status?: true
    occurredAt?: true
    publishedAt?: true
  }

  export type OutboxEventMaxAggregateInputType = {
    id?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    causationId?: true
    status?: true
    occurredAt?: true
    publishedAt?: true
  }

  export type OutboxEventCountAggregateInputType = {
    id?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    causationId?: true
    payloadJson?: true
    status?: true
    occurredAt?: true
    publishedAt?: true
    _all?: true
  }

  export type OutboxEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvent to aggregate.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutboxEvents
    **/
    _count?: true | OutboxEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OutboxEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OutboxEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutboxEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutboxEventMaxAggregateInputType
  }

  export type GetOutboxEventAggregateType<T extends OutboxEventAggregateArgs> = {
        [P in keyof T & keyof AggregateOutboxEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutboxEvent[P]>
      : GetScalarType<T[P], AggregateOutboxEvent[P]>
  }




  export type OutboxEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutboxEventWhereInput
    orderBy?: OutboxEventOrderByWithAggregationInput | OutboxEventOrderByWithAggregationInput[]
    by: OutboxEventScalarFieldEnum[] | OutboxEventScalarFieldEnum
    having?: OutboxEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutboxEventCountAggregateInputType | true
    _avg?: OutboxEventAvgAggregateInputType
    _sum?: OutboxEventSumAggregateInputType
    _min?: OutboxEventMinAggregateInputType
    _max?: OutboxEventMaxAggregateInputType
  }

  export type OutboxEventGroupByOutputType = {
    id: string
    eventType: string
    schemaVersion: number
    aggregateType: string
    aggregateId: string
    aggregateSeq: bigint
    correlationId: string
    causationId: string | null
    payloadJson: JsonValue
    status: $Enums.OutboxStatus
    occurredAt: Date
    publishedAt: Date | null
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  type GetOutboxEventGroupByPayload<T extends OutboxEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutboxEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutboxEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
            : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
        }
      >
    >


  export type OutboxEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    causationId?: boolean
    payloadJson?: boolean
    status?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    causationId?: boolean
    payloadJson?: boolean
    status?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    causationId?: boolean
    payloadJson?: boolean
    status?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectScalar = {
    id?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    causationId?: boolean
    payloadJson?: boolean
    status?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
  }

  export type OutboxEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventType" | "schemaVersion" | "aggregateType" | "aggregateId" | "aggregateSeq" | "correlationId" | "causationId" | "payloadJson" | "status" | "occurredAt" | "publishedAt", ExtArgs["result"]["outboxEvent"]>

  export type $OutboxEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutboxEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventType: string
      schemaVersion: number
      aggregateType: string
      aggregateId: string
      aggregateSeq: bigint
      correlationId: string
      causationId: string | null
      payloadJson: Prisma.JsonValue
      status: $Enums.OutboxStatus
      occurredAt: Date
      publishedAt: Date | null
    }, ExtArgs["result"]["outboxEvent"]>
    composites: {}
  }

  type OutboxEventGetPayload<S extends boolean | null | undefined | OutboxEventDefaultArgs> = $Result.GetResult<Prisma.$OutboxEventPayload, S>

  type OutboxEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutboxEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutboxEventCountAggregateInputType | true
    }

  export interface OutboxEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutboxEvent'], meta: { name: 'OutboxEvent' } }
    /**
     * Find zero or one OutboxEvent that matches the filter.
     * @param {OutboxEventFindUniqueArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutboxEventFindUniqueArgs>(args: SelectSubset<T, OutboxEventFindUniqueArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OutboxEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutboxEventFindUniqueOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutboxEventFindUniqueOrThrowArgs>(args: SelectSubset<T, OutboxEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutboxEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutboxEventFindFirstArgs>(args?: SelectSubset<T, OutboxEventFindFirstArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutboxEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutboxEventFindFirstOrThrowArgs>(args?: SelectSubset<T, OutboxEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OutboxEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany()
     * 
     * // Get first 10 OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutboxEventFindManyArgs>(args?: SelectSubset<T, OutboxEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OutboxEvent.
     * @param {OutboxEventCreateArgs} args - Arguments to create a OutboxEvent.
     * @example
     * // Create one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.create({
     *   data: {
     *     // ... data to create a OutboxEvent
     *   }
     * })
     * 
     */
    create<T extends OutboxEventCreateArgs>(args: SelectSubset<T, OutboxEventCreateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OutboxEvents.
     * @param {OutboxEventCreateManyArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutboxEventCreateManyArgs>(args?: SelectSubset<T, OutboxEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutboxEvents and returns the data saved in the database.
     * @param {OutboxEventCreateManyAndReturnArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutboxEventCreateManyAndReturnArgs>(args?: SelectSubset<T, OutboxEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OutboxEvent.
     * @param {OutboxEventDeleteArgs} args - Arguments to delete one OutboxEvent.
     * @example
     * // Delete one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.delete({
     *   where: {
     *     // ... filter to delete one OutboxEvent
     *   }
     * })
     * 
     */
    delete<T extends OutboxEventDeleteArgs>(args: SelectSubset<T, OutboxEventDeleteArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OutboxEvent.
     * @param {OutboxEventUpdateArgs} args - Arguments to update one OutboxEvent.
     * @example
     * // Update one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutboxEventUpdateArgs>(args: SelectSubset<T, OutboxEventUpdateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OutboxEvents.
     * @param {OutboxEventDeleteManyArgs} args - Arguments to filter OutboxEvents to delete.
     * @example
     * // Delete a few OutboxEvents
     * const { count } = await prisma.outboxEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutboxEventDeleteManyArgs>(args?: SelectSubset<T, OutboxEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutboxEventUpdateManyArgs>(args: SelectSubset<T, OutboxEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents and returns the data updated in the database.
     * @param {OutboxEventUpdateManyAndReturnArgs} args - Arguments to update many OutboxEvents.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OutboxEventUpdateManyAndReturnArgs>(args: SelectSubset<T, OutboxEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OutboxEvent.
     * @param {OutboxEventUpsertArgs} args - Arguments to update or create a OutboxEvent.
     * @example
     * // Update or create a OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.upsert({
     *   create: {
     *     // ... data to create a OutboxEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutboxEvent we want to update
     *   }
     * })
     */
    upsert<T extends OutboxEventUpsertArgs>(args: SelectSubset<T, OutboxEventUpsertArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventCountArgs} args - Arguments to filter OutboxEvents to count.
     * @example
     * // Count the number of OutboxEvents
     * const count = await prisma.outboxEvent.count({
     *   where: {
     *     // ... the filter for the OutboxEvents we want to count
     *   }
     * })
    **/
    count<T extends OutboxEventCountArgs>(
      args?: Subset<T, OutboxEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutboxEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OutboxEventAggregateArgs>(args: Subset<T, OutboxEventAggregateArgs>): Prisma.PrismaPromise<GetOutboxEventAggregateType<T>>

    /**
     * Group by OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OutboxEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutboxEventGroupByArgs['orderBy'] }
        : { orderBy?: OutboxEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OutboxEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutboxEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutboxEvent model
   */
  readonly fields: OutboxEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutboxEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutboxEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OutboxEvent model
   */
  interface OutboxEventFieldRefs {
    readonly id: FieldRef<"OutboxEvent", 'String'>
    readonly eventType: FieldRef<"OutboxEvent", 'String'>
    readonly schemaVersion: FieldRef<"OutboxEvent", 'Int'>
    readonly aggregateType: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateId: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateSeq: FieldRef<"OutboxEvent", 'BigInt'>
    readonly correlationId: FieldRef<"OutboxEvent", 'String'>
    readonly causationId: FieldRef<"OutboxEvent", 'String'>
    readonly payloadJson: FieldRef<"OutboxEvent", 'Json'>
    readonly status: FieldRef<"OutboxEvent", 'OutboxStatus'>
    readonly occurredAt: FieldRef<"OutboxEvent", 'DateTime'>
    readonly publishedAt: FieldRef<"OutboxEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutboxEvent findUnique
   */
  export type OutboxEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findUniqueOrThrow
   */
  export type OutboxEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findFirst
   */
  export type OutboxEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findFirstOrThrow
   */
  export type OutboxEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findMany
   */
  export type OutboxEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvents to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent create
   */
  export type OutboxEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to create a OutboxEvent.
     */
    data: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
  }

  /**
   * OutboxEvent createMany
   */
  export type OutboxEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent createManyAndReturn
   */
  export type OutboxEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent update
   */
  export type OutboxEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to update a OutboxEvent.
     */
    data: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
    /**
     * Choose, which OutboxEvent to update.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent updateMany
   */
  export type OutboxEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent updateManyAndReturn
   */
  export type OutboxEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent upsert
   */
  export type OutboxEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The filter to search for the OutboxEvent to update in case it exists.
     */
    where: OutboxEventWhereUniqueInput
    /**
     * In case the OutboxEvent found by the `where` argument doesn't exist, create a new OutboxEvent with this data.
     */
    create: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
    /**
     * In case the OutboxEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
  }

  /**
   * OutboxEvent delete
   */
  export type OutboxEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter which OutboxEvent to delete.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent deleteMany
   */
  export type OutboxEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvents to delete
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to delete.
     */
    limit?: number
  }

  /**
   * OutboxEvent without action
   */
  export type OutboxEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
  }


  /**
   * Model ProcessedEvent
   */

  export type AggregateProcessedEvent = {
    _count: ProcessedEventCountAggregateOutputType | null
    _min: ProcessedEventMinAggregateOutputType | null
    _max: ProcessedEventMaxAggregateOutputType | null
  }

  export type ProcessedEventMinAggregateOutputType = {
    eventId: string | null
    consumerGroup: string | null
    processedAt: Date | null
  }

  export type ProcessedEventMaxAggregateOutputType = {
    eventId: string | null
    consumerGroup: string | null
    processedAt: Date | null
  }

  export type ProcessedEventCountAggregateOutputType = {
    eventId: number
    consumerGroup: number
    processedAt: number
    _all: number
  }


  export type ProcessedEventMinAggregateInputType = {
    eventId?: true
    consumerGroup?: true
    processedAt?: true
  }

  export type ProcessedEventMaxAggregateInputType = {
    eventId?: true
    consumerGroup?: true
    processedAt?: true
  }

  export type ProcessedEventCountAggregateInputType = {
    eventId?: true
    consumerGroup?: true
    processedAt?: true
    _all?: true
  }

  export type ProcessedEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProcessedEvent to aggregate.
     */
    where?: ProcessedEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessedEvents to fetch.
     */
    orderBy?: ProcessedEventOrderByWithRelationInput | ProcessedEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProcessedEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessedEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessedEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProcessedEvents
    **/
    _count?: true | ProcessedEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProcessedEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProcessedEventMaxAggregateInputType
  }

  export type GetProcessedEventAggregateType<T extends ProcessedEventAggregateArgs> = {
        [P in keyof T & keyof AggregateProcessedEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProcessedEvent[P]>
      : GetScalarType<T[P], AggregateProcessedEvent[P]>
  }




  export type ProcessedEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcessedEventWhereInput
    orderBy?: ProcessedEventOrderByWithAggregationInput | ProcessedEventOrderByWithAggregationInput[]
    by: ProcessedEventScalarFieldEnum[] | ProcessedEventScalarFieldEnum
    having?: ProcessedEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProcessedEventCountAggregateInputType | true
    _min?: ProcessedEventMinAggregateInputType
    _max?: ProcessedEventMaxAggregateInputType
  }

  export type ProcessedEventGroupByOutputType = {
    eventId: string
    consumerGroup: string
    processedAt: Date
    _count: ProcessedEventCountAggregateOutputType | null
    _min: ProcessedEventMinAggregateOutputType | null
    _max: ProcessedEventMaxAggregateOutputType | null
  }

  type GetProcessedEventGroupByPayload<T extends ProcessedEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProcessedEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProcessedEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProcessedEventGroupByOutputType[P]>
            : GetScalarType<T[P], ProcessedEventGroupByOutputType[P]>
        }
      >
    >


  export type ProcessedEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    eventId?: boolean
    consumerGroup?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["processedEvent"]>

  export type ProcessedEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    eventId?: boolean
    consumerGroup?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["processedEvent"]>

  export type ProcessedEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    eventId?: boolean
    consumerGroup?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["processedEvent"]>

  export type ProcessedEventSelectScalar = {
    eventId?: boolean
    consumerGroup?: boolean
    processedAt?: boolean
  }

  export type ProcessedEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"eventId" | "consumerGroup" | "processedAt", ExtArgs["result"]["processedEvent"]>

  export type $ProcessedEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProcessedEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      eventId: string
      consumerGroup: string
      processedAt: Date
    }, ExtArgs["result"]["processedEvent"]>
    composites: {}
  }

  type ProcessedEventGetPayload<S extends boolean | null | undefined | ProcessedEventDefaultArgs> = $Result.GetResult<Prisma.$ProcessedEventPayload, S>

  type ProcessedEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProcessedEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProcessedEventCountAggregateInputType | true
    }

  export interface ProcessedEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProcessedEvent'], meta: { name: 'ProcessedEvent' } }
    /**
     * Find zero or one ProcessedEvent that matches the filter.
     * @param {ProcessedEventFindUniqueArgs} args - Arguments to find a ProcessedEvent
     * @example
     * // Get one ProcessedEvent
     * const processedEvent = await prisma.processedEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProcessedEventFindUniqueArgs>(args: SelectSubset<T, ProcessedEventFindUniqueArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProcessedEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProcessedEventFindUniqueOrThrowArgs} args - Arguments to find a ProcessedEvent
     * @example
     * // Get one ProcessedEvent
     * const processedEvent = await prisma.processedEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProcessedEventFindUniqueOrThrowArgs>(args: SelectSubset<T, ProcessedEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProcessedEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventFindFirstArgs} args - Arguments to find a ProcessedEvent
     * @example
     * // Get one ProcessedEvent
     * const processedEvent = await prisma.processedEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProcessedEventFindFirstArgs>(args?: SelectSubset<T, ProcessedEventFindFirstArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProcessedEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventFindFirstOrThrowArgs} args - Arguments to find a ProcessedEvent
     * @example
     * // Get one ProcessedEvent
     * const processedEvent = await prisma.processedEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProcessedEventFindFirstOrThrowArgs>(args?: SelectSubset<T, ProcessedEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProcessedEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProcessedEvents
     * const processedEvents = await prisma.processedEvent.findMany()
     * 
     * // Get first 10 ProcessedEvents
     * const processedEvents = await prisma.processedEvent.findMany({ take: 10 })
     * 
     * // Only select the `eventId`
     * const processedEventWithEventIdOnly = await prisma.processedEvent.findMany({ select: { eventId: true } })
     * 
     */
    findMany<T extends ProcessedEventFindManyArgs>(args?: SelectSubset<T, ProcessedEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProcessedEvent.
     * @param {ProcessedEventCreateArgs} args - Arguments to create a ProcessedEvent.
     * @example
     * // Create one ProcessedEvent
     * const ProcessedEvent = await prisma.processedEvent.create({
     *   data: {
     *     // ... data to create a ProcessedEvent
     *   }
     * })
     * 
     */
    create<T extends ProcessedEventCreateArgs>(args: SelectSubset<T, ProcessedEventCreateArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProcessedEvents.
     * @param {ProcessedEventCreateManyArgs} args - Arguments to create many ProcessedEvents.
     * @example
     * // Create many ProcessedEvents
     * const processedEvent = await prisma.processedEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProcessedEventCreateManyArgs>(args?: SelectSubset<T, ProcessedEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProcessedEvents and returns the data saved in the database.
     * @param {ProcessedEventCreateManyAndReturnArgs} args - Arguments to create many ProcessedEvents.
     * @example
     * // Create many ProcessedEvents
     * const processedEvent = await prisma.processedEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProcessedEvents and only return the `eventId`
     * const processedEventWithEventIdOnly = await prisma.processedEvent.createManyAndReturn({
     *   select: { eventId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProcessedEventCreateManyAndReturnArgs>(args?: SelectSubset<T, ProcessedEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProcessedEvent.
     * @param {ProcessedEventDeleteArgs} args - Arguments to delete one ProcessedEvent.
     * @example
     * // Delete one ProcessedEvent
     * const ProcessedEvent = await prisma.processedEvent.delete({
     *   where: {
     *     // ... filter to delete one ProcessedEvent
     *   }
     * })
     * 
     */
    delete<T extends ProcessedEventDeleteArgs>(args: SelectSubset<T, ProcessedEventDeleteArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProcessedEvent.
     * @param {ProcessedEventUpdateArgs} args - Arguments to update one ProcessedEvent.
     * @example
     * // Update one ProcessedEvent
     * const processedEvent = await prisma.processedEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProcessedEventUpdateArgs>(args: SelectSubset<T, ProcessedEventUpdateArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProcessedEvents.
     * @param {ProcessedEventDeleteManyArgs} args - Arguments to filter ProcessedEvents to delete.
     * @example
     * // Delete a few ProcessedEvents
     * const { count } = await prisma.processedEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProcessedEventDeleteManyArgs>(args?: SelectSubset<T, ProcessedEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProcessedEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProcessedEvents
     * const processedEvent = await prisma.processedEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProcessedEventUpdateManyArgs>(args: SelectSubset<T, ProcessedEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProcessedEvents and returns the data updated in the database.
     * @param {ProcessedEventUpdateManyAndReturnArgs} args - Arguments to update many ProcessedEvents.
     * @example
     * // Update many ProcessedEvents
     * const processedEvent = await prisma.processedEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProcessedEvents and only return the `eventId`
     * const processedEventWithEventIdOnly = await prisma.processedEvent.updateManyAndReturn({
     *   select: { eventId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProcessedEventUpdateManyAndReturnArgs>(args: SelectSubset<T, ProcessedEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProcessedEvent.
     * @param {ProcessedEventUpsertArgs} args - Arguments to update or create a ProcessedEvent.
     * @example
     * // Update or create a ProcessedEvent
     * const processedEvent = await prisma.processedEvent.upsert({
     *   create: {
     *     // ... data to create a ProcessedEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProcessedEvent we want to update
     *   }
     * })
     */
    upsert<T extends ProcessedEventUpsertArgs>(args: SelectSubset<T, ProcessedEventUpsertArgs<ExtArgs>>): Prisma__ProcessedEventClient<$Result.GetResult<Prisma.$ProcessedEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProcessedEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventCountArgs} args - Arguments to filter ProcessedEvents to count.
     * @example
     * // Count the number of ProcessedEvents
     * const count = await prisma.processedEvent.count({
     *   where: {
     *     // ... the filter for the ProcessedEvents we want to count
     *   }
     * })
    **/
    count<T extends ProcessedEventCountArgs>(
      args?: Subset<T, ProcessedEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProcessedEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProcessedEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProcessedEventAggregateArgs>(args: Subset<T, ProcessedEventAggregateArgs>): Prisma.PrismaPromise<GetProcessedEventAggregateType<T>>

    /**
     * Group by ProcessedEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcessedEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProcessedEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProcessedEventGroupByArgs['orderBy'] }
        : { orderBy?: ProcessedEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProcessedEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProcessedEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProcessedEvent model
   */
  readonly fields: ProcessedEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProcessedEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProcessedEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProcessedEvent model
   */
  interface ProcessedEventFieldRefs {
    readonly eventId: FieldRef<"ProcessedEvent", 'String'>
    readonly consumerGroup: FieldRef<"ProcessedEvent", 'String'>
    readonly processedAt: FieldRef<"ProcessedEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProcessedEvent findUnique
   */
  export type ProcessedEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter, which ProcessedEvent to fetch.
     */
    where: ProcessedEventWhereUniqueInput
  }

  /**
   * ProcessedEvent findUniqueOrThrow
   */
  export type ProcessedEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter, which ProcessedEvent to fetch.
     */
    where: ProcessedEventWhereUniqueInput
  }

  /**
   * ProcessedEvent findFirst
   */
  export type ProcessedEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter, which ProcessedEvent to fetch.
     */
    where?: ProcessedEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessedEvents to fetch.
     */
    orderBy?: ProcessedEventOrderByWithRelationInput | ProcessedEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProcessedEvents.
     */
    cursor?: ProcessedEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessedEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessedEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProcessedEvents.
     */
    distinct?: ProcessedEventScalarFieldEnum | ProcessedEventScalarFieldEnum[]
  }

  /**
   * ProcessedEvent findFirstOrThrow
   */
  export type ProcessedEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter, which ProcessedEvent to fetch.
     */
    where?: ProcessedEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessedEvents to fetch.
     */
    orderBy?: ProcessedEventOrderByWithRelationInput | ProcessedEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProcessedEvents.
     */
    cursor?: ProcessedEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessedEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessedEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProcessedEvents.
     */
    distinct?: ProcessedEventScalarFieldEnum | ProcessedEventScalarFieldEnum[]
  }

  /**
   * ProcessedEvent findMany
   */
  export type ProcessedEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter, which ProcessedEvents to fetch.
     */
    where?: ProcessedEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProcessedEvents to fetch.
     */
    orderBy?: ProcessedEventOrderByWithRelationInput | ProcessedEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProcessedEvents.
     */
    cursor?: ProcessedEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProcessedEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProcessedEvents.
     */
    skip?: number
    distinct?: ProcessedEventScalarFieldEnum | ProcessedEventScalarFieldEnum[]
  }

  /**
   * ProcessedEvent create
   */
  export type ProcessedEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * The data needed to create a ProcessedEvent.
     */
    data: XOR<ProcessedEventCreateInput, ProcessedEventUncheckedCreateInput>
  }

  /**
   * ProcessedEvent createMany
   */
  export type ProcessedEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProcessedEvents.
     */
    data: ProcessedEventCreateManyInput | ProcessedEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProcessedEvent createManyAndReturn
   */
  export type ProcessedEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * The data used to create many ProcessedEvents.
     */
    data: ProcessedEventCreateManyInput | ProcessedEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProcessedEvent update
   */
  export type ProcessedEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * The data needed to update a ProcessedEvent.
     */
    data: XOR<ProcessedEventUpdateInput, ProcessedEventUncheckedUpdateInput>
    /**
     * Choose, which ProcessedEvent to update.
     */
    where: ProcessedEventWhereUniqueInput
  }

  /**
   * ProcessedEvent updateMany
   */
  export type ProcessedEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProcessedEvents.
     */
    data: XOR<ProcessedEventUpdateManyMutationInput, ProcessedEventUncheckedUpdateManyInput>
    /**
     * Filter which ProcessedEvents to update
     */
    where?: ProcessedEventWhereInput
    /**
     * Limit how many ProcessedEvents to update.
     */
    limit?: number
  }

  /**
   * ProcessedEvent updateManyAndReturn
   */
  export type ProcessedEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * The data used to update ProcessedEvents.
     */
    data: XOR<ProcessedEventUpdateManyMutationInput, ProcessedEventUncheckedUpdateManyInput>
    /**
     * Filter which ProcessedEvents to update
     */
    where?: ProcessedEventWhereInput
    /**
     * Limit how many ProcessedEvents to update.
     */
    limit?: number
  }

  /**
   * ProcessedEvent upsert
   */
  export type ProcessedEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * The filter to search for the ProcessedEvent to update in case it exists.
     */
    where: ProcessedEventWhereUniqueInput
    /**
     * In case the ProcessedEvent found by the `where` argument doesn't exist, create a new ProcessedEvent with this data.
     */
    create: XOR<ProcessedEventCreateInput, ProcessedEventUncheckedCreateInput>
    /**
     * In case the ProcessedEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProcessedEventUpdateInput, ProcessedEventUncheckedUpdateInput>
  }

  /**
   * ProcessedEvent delete
   */
  export type ProcessedEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
    /**
     * Filter which ProcessedEvent to delete.
     */
    where: ProcessedEventWhereUniqueInput
  }

  /**
   * ProcessedEvent deleteMany
   */
  export type ProcessedEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProcessedEvents to delete
     */
    where?: ProcessedEventWhereInput
    /**
     * Limit how many ProcessedEvents to delete.
     */
    limit?: number
  }

  /**
   * ProcessedEvent without action
   */
  export type ProcessedEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProcessedEvent
     */
    select?: ProcessedEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProcessedEvent
     */
    omit?: ProcessedEventOmit<ExtArgs> | null
  }


  /**
   * Model JobDispatch
   */

  export type AggregateJobDispatch = {
    _count: JobDispatchCountAggregateOutputType | null
    _avg: JobDispatchAvgAggregateOutputType | null
    _sum: JobDispatchSumAggregateOutputType | null
    _min: JobDispatchMinAggregateOutputType | null
    _max: JobDispatchMaxAggregateOutputType | null
  }

  export type JobDispatchAvgAggregateOutputType = {
    priority: number | null
    attempts: number | null
  }

  export type JobDispatchSumAggregateOutputType = {
    priority: number | null
    attempts: number | null
  }

  export type JobDispatchMinAggregateOutputType = {
    id: string | null
    queueName: string | null
    jobName: string | null
    jobId: string | null
    priority: number | null
    status: $Enums.JobDispatchStatus | null
    attempts: number | null
    nextRetryAt: Date | null
    createdAt: Date | null
    enqueuedAt: Date | null
  }

  export type JobDispatchMaxAggregateOutputType = {
    id: string | null
    queueName: string | null
    jobName: string | null
    jobId: string | null
    priority: number | null
    status: $Enums.JobDispatchStatus | null
    attempts: number | null
    nextRetryAt: Date | null
    createdAt: Date | null
    enqueuedAt: Date | null
  }

  export type JobDispatchCountAggregateOutputType = {
    id: number
    queueName: number
    jobName: number
    jobId: number
    priority: number
    payloadJson: number
    status: number
    attempts: number
    nextRetryAt: number
    createdAt: number
    enqueuedAt: number
    _all: number
  }


  export type JobDispatchAvgAggregateInputType = {
    priority?: true
    attempts?: true
  }

  export type JobDispatchSumAggregateInputType = {
    priority?: true
    attempts?: true
  }

  export type JobDispatchMinAggregateInputType = {
    id?: true
    queueName?: true
    jobName?: true
    jobId?: true
    priority?: true
    status?: true
    attempts?: true
    nextRetryAt?: true
    createdAt?: true
    enqueuedAt?: true
  }

  export type JobDispatchMaxAggregateInputType = {
    id?: true
    queueName?: true
    jobName?: true
    jobId?: true
    priority?: true
    status?: true
    attempts?: true
    nextRetryAt?: true
    createdAt?: true
    enqueuedAt?: true
  }

  export type JobDispatchCountAggregateInputType = {
    id?: true
    queueName?: true
    jobName?: true
    jobId?: true
    priority?: true
    payloadJson?: true
    status?: true
    attempts?: true
    nextRetryAt?: true
    createdAt?: true
    enqueuedAt?: true
    _all?: true
  }

  export type JobDispatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobDispatch to aggregate.
     */
    where?: JobDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobDispatches to fetch.
     */
    orderBy?: JobDispatchOrderByWithRelationInput | JobDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JobDispatches
    **/
    _count?: true | JobDispatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JobDispatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JobDispatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobDispatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobDispatchMaxAggregateInputType
  }

  export type GetJobDispatchAggregateType<T extends JobDispatchAggregateArgs> = {
        [P in keyof T & keyof AggregateJobDispatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJobDispatch[P]>
      : GetScalarType<T[P], AggregateJobDispatch[P]>
  }




  export type JobDispatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobDispatchWhereInput
    orderBy?: JobDispatchOrderByWithAggregationInput | JobDispatchOrderByWithAggregationInput[]
    by: JobDispatchScalarFieldEnum[] | JobDispatchScalarFieldEnum
    having?: JobDispatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobDispatchCountAggregateInputType | true
    _avg?: JobDispatchAvgAggregateInputType
    _sum?: JobDispatchSumAggregateInputType
    _min?: JobDispatchMinAggregateInputType
    _max?: JobDispatchMaxAggregateInputType
  }

  export type JobDispatchGroupByOutputType = {
    id: string
    queueName: string
    jobName: string
    jobId: string
    priority: number
    payloadJson: JsonValue
    status: $Enums.JobDispatchStatus
    attempts: number
    nextRetryAt: Date | null
    createdAt: Date
    enqueuedAt: Date | null
    _count: JobDispatchCountAggregateOutputType | null
    _avg: JobDispatchAvgAggregateOutputType | null
    _sum: JobDispatchSumAggregateOutputType | null
    _min: JobDispatchMinAggregateOutputType | null
    _max: JobDispatchMaxAggregateOutputType | null
  }

  type GetJobDispatchGroupByPayload<T extends JobDispatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobDispatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobDispatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobDispatchGroupByOutputType[P]>
            : GetScalarType<T[P], JobDispatchGroupByOutputType[P]>
        }
      >
    >


  export type JobDispatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    queueName?: boolean
    jobName?: boolean
    jobId?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    attempts?: boolean
    nextRetryAt?: boolean
    createdAt?: boolean
    enqueuedAt?: boolean
  }, ExtArgs["result"]["jobDispatch"]>

  export type JobDispatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    queueName?: boolean
    jobName?: boolean
    jobId?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    attempts?: boolean
    nextRetryAt?: boolean
    createdAt?: boolean
    enqueuedAt?: boolean
  }, ExtArgs["result"]["jobDispatch"]>

  export type JobDispatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    queueName?: boolean
    jobName?: boolean
    jobId?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    attempts?: boolean
    nextRetryAt?: boolean
    createdAt?: boolean
    enqueuedAt?: boolean
  }, ExtArgs["result"]["jobDispatch"]>

  export type JobDispatchSelectScalar = {
    id?: boolean
    queueName?: boolean
    jobName?: boolean
    jobId?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    attempts?: boolean
    nextRetryAt?: boolean
    createdAt?: boolean
    enqueuedAt?: boolean
  }

  export type JobDispatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "queueName" | "jobName" | "jobId" | "priority" | "payloadJson" | "status" | "attempts" | "nextRetryAt" | "createdAt" | "enqueuedAt", ExtArgs["result"]["jobDispatch"]>

  export type $JobDispatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JobDispatch"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      queueName: string
      jobName: string
      jobId: string
      priority: number
      payloadJson: Prisma.JsonValue
      status: $Enums.JobDispatchStatus
      attempts: number
      nextRetryAt: Date | null
      createdAt: Date
      enqueuedAt: Date | null
    }, ExtArgs["result"]["jobDispatch"]>
    composites: {}
  }

  type JobDispatchGetPayload<S extends boolean | null | undefined | JobDispatchDefaultArgs> = $Result.GetResult<Prisma.$JobDispatchPayload, S>

  type JobDispatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobDispatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobDispatchCountAggregateInputType | true
    }

  export interface JobDispatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JobDispatch'], meta: { name: 'JobDispatch' } }
    /**
     * Find zero or one JobDispatch that matches the filter.
     * @param {JobDispatchFindUniqueArgs} args - Arguments to find a JobDispatch
     * @example
     * // Get one JobDispatch
     * const jobDispatch = await prisma.jobDispatch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobDispatchFindUniqueArgs>(args: SelectSubset<T, JobDispatchFindUniqueArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JobDispatch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobDispatchFindUniqueOrThrowArgs} args - Arguments to find a JobDispatch
     * @example
     * // Get one JobDispatch
     * const jobDispatch = await prisma.jobDispatch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobDispatchFindUniqueOrThrowArgs>(args: SelectSubset<T, JobDispatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobDispatch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchFindFirstArgs} args - Arguments to find a JobDispatch
     * @example
     * // Get one JobDispatch
     * const jobDispatch = await prisma.jobDispatch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobDispatchFindFirstArgs>(args?: SelectSubset<T, JobDispatchFindFirstArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobDispatch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchFindFirstOrThrowArgs} args - Arguments to find a JobDispatch
     * @example
     * // Get one JobDispatch
     * const jobDispatch = await prisma.jobDispatch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobDispatchFindFirstOrThrowArgs>(args?: SelectSubset<T, JobDispatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JobDispatches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JobDispatches
     * const jobDispatches = await prisma.jobDispatch.findMany()
     * 
     * // Get first 10 JobDispatches
     * const jobDispatches = await prisma.jobDispatch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jobDispatchWithIdOnly = await prisma.jobDispatch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JobDispatchFindManyArgs>(args?: SelectSubset<T, JobDispatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JobDispatch.
     * @param {JobDispatchCreateArgs} args - Arguments to create a JobDispatch.
     * @example
     * // Create one JobDispatch
     * const JobDispatch = await prisma.jobDispatch.create({
     *   data: {
     *     // ... data to create a JobDispatch
     *   }
     * })
     * 
     */
    create<T extends JobDispatchCreateArgs>(args: SelectSubset<T, JobDispatchCreateArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JobDispatches.
     * @param {JobDispatchCreateManyArgs} args - Arguments to create many JobDispatches.
     * @example
     * // Create many JobDispatches
     * const jobDispatch = await prisma.jobDispatch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobDispatchCreateManyArgs>(args?: SelectSubset<T, JobDispatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JobDispatches and returns the data saved in the database.
     * @param {JobDispatchCreateManyAndReturnArgs} args - Arguments to create many JobDispatches.
     * @example
     * // Create many JobDispatches
     * const jobDispatch = await prisma.jobDispatch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JobDispatches and only return the `id`
     * const jobDispatchWithIdOnly = await prisma.jobDispatch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobDispatchCreateManyAndReturnArgs>(args?: SelectSubset<T, JobDispatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JobDispatch.
     * @param {JobDispatchDeleteArgs} args - Arguments to delete one JobDispatch.
     * @example
     * // Delete one JobDispatch
     * const JobDispatch = await prisma.jobDispatch.delete({
     *   where: {
     *     // ... filter to delete one JobDispatch
     *   }
     * })
     * 
     */
    delete<T extends JobDispatchDeleteArgs>(args: SelectSubset<T, JobDispatchDeleteArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JobDispatch.
     * @param {JobDispatchUpdateArgs} args - Arguments to update one JobDispatch.
     * @example
     * // Update one JobDispatch
     * const jobDispatch = await prisma.jobDispatch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobDispatchUpdateArgs>(args: SelectSubset<T, JobDispatchUpdateArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JobDispatches.
     * @param {JobDispatchDeleteManyArgs} args - Arguments to filter JobDispatches to delete.
     * @example
     * // Delete a few JobDispatches
     * const { count } = await prisma.jobDispatch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobDispatchDeleteManyArgs>(args?: SelectSubset<T, JobDispatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobDispatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JobDispatches
     * const jobDispatch = await prisma.jobDispatch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobDispatchUpdateManyArgs>(args: SelectSubset<T, JobDispatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobDispatches and returns the data updated in the database.
     * @param {JobDispatchUpdateManyAndReturnArgs} args - Arguments to update many JobDispatches.
     * @example
     * // Update many JobDispatches
     * const jobDispatch = await prisma.jobDispatch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JobDispatches and only return the `id`
     * const jobDispatchWithIdOnly = await prisma.jobDispatch.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends JobDispatchUpdateManyAndReturnArgs>(args: SelectSubset<T, JobDispatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JobDispatch.
     * @param {JobDispatchUpsertArgs} args - Arguments to update or create a JobDispatch.
     * @example
     * // Update or create a JobDispatch
     * const jobDispatch = await prisma.jobDispatch.upsert({
     *   create: {
     *     // ... data to create a JobDispatch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JobDispatch we want to update
     *   }
     * })
     */
    upsert<T extends JobDispatchUpsertArgs>(args: SelectSubset<T, JobDispatchUpsertArgs<ExtArgs>>): Prisma__JobDispatchClient<$Result.GetResult<Prisma.$JobDispatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JobDispatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchCountArgs} args - Arguments to filter JobDispatches to count.
     * @example
     * // Count the number of JobDispatches
     * const count = await prisma.jobDispatch.count({
     *   where: {
     *     // ... the filter for the JobDispatches we want to count
     *   }
     * })
    **/
    count<T extends JobDispatchCountArgs>(
      args?: Subset<T, JobDispatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobDispatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JobDispatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends JobDispatchAggregateArgs>(args: Subset<T, JobDispatchAggregateArgs>): Prisma.PrismaPromise<GetJobDispatchAggregateType<T>>

    /**
     * Group by JobDispatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobDispatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends JobDispatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobDispatchGroupByArgs['orderBy'] }
        : { orderBy?: JobDispatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, JobDispatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobDispatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JobDispatch model
   */
  readonly fields: JobDispatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JobDispatch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobDispatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the JobDispatch model
   */
  interface JobDispatchFieldRefs {
    readonly id: FieldRef<"JobDispatch", 'String'>
    readonly queueName: FieldRef<"JobDispatch", 'String'>
    readonly jobName: FieldRef<"JobDispatch", 'String'>
    readonly jobId: FieldRef<"JobDispatch", 'String'>
    readonly priority: FieldRef<"JobDispatch", 'Int'>
    readonly payloadJson: FieldRef<"JobDispatch", 'Json'>
    readonly status: FieldRef<"JobDispatch", 'JobDispatchStatus'>
    readonly attempts: FieldRef<"JobDispatch", 'Int'>
    readonly nextRetryAt: FieldRef<"JobDispatch", 'DateTime'>
    readonly createdAt: FieldRef<"JobDispatch", 'DateTime'>
    readonly enqueuedAt: FieldRef<"JobDispatch", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * JobDispatch findUnique
   */
  export type JobDispatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter, which JobDispatch to fetch.
     */
    where: JobDispatchWhereUniqueInput
  }

  /**
   * JobDispatch findUniqueOrThrow
   */
  export type JobDispatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter, which JobDispatch to fetch.
     */
    where: JobDispatchWhereUniqueInput
  }

  /**
   * JobDispatch findFirst
   */
  export type JobDispatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter, which JobDispatch to fetch.
     */
    where?: JobDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobDispatches to fetch.
     */
    orderBy?: JobDispatchOrderByWithRelationInput | JobDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobDispatches.
     */
    cursor?: JobDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobDispatches.
     */
    distinct?: JobDispatchScalarFieldEnum | JobDispatchScalarFieldEnum[]
  }

  /**
   * JobDispatch findFirstOrThrow
   */
  export type JobDispatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter, which JobDispatch to fetch.
     */
    where?: JobDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobDispatches to fetch.
     */
    orderBy?: JobDispatchOrderByWithRelationInput | JobDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobDispatches.
     */
    cursor?: JobDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobDispatches.
     */
    distinct?: JobDispatchScalarFieldEnum | JobDispatchScalarFieldEnum[]
  }

  /**
   * JobDispatch findMany
   */
  export type JobDispatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter, which JobDispatches to fetch.
     */
    where?: JobDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobDispatches to fetch.
     */
    orderBy?: JobDispatchOrderByWithRelationInput | JobDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JobDispatches.
     */
    cursor?: JobDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobDispatches.
     */
    skip?: number
    distinct?: JobDispatchScalarFieldEnum | JobDispatchScalarFieldEnum[]
  }

  /**
   * JobDispatch create
   */
  export type JobDispatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * The data needed to create a JobDispatch.
     */
    data: XOR<JobDispatchCreateInput, JobDispatchUncheckedCreateInput>
  }

  /**
   * JobDispatch createMany
   */
  export type JobDispatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JobDispatches.
     */
    data: JobDispatchCreateManyInput | JobDispatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobDispatch createManyAndReturn
   */
  export type JobDispatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * The data used to create many JobDispatches.
     */
    data: JobDispatchCreateManyInput | JobDispatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobDispatch update
   */
  export type JobDispatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * The data needed to update a JobDispatch.
     */
    data: XOR<JobDispatchUpdateInput, JobDispatchUncheckedUpdateInput>
    /**
     * Choose, which JobDispatch to update.
     */
    where: JobDispatchWhereUniqueInput
  }

  /**
   * JobDispatch updateMany
   */
  export type JobDispatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JobDispatches.
     */
    data: XOR<JobDispatchUpdateManyMutationInput, JobDispatchUncheckedUpdateManyInput>
    /**
     * Filter which JobDispatches to update
     */
    where?: JobDispatchWhereInput
    /**
     * Limit how many JobDispatches to update.
     */
    limit?: number
  }

  /**
   * JobDispatch updateManyAndReturn
   */
  export type JobDispatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * The data used to update JobDispatches.
     */
    data: XOR<JobDispatchUpdateManyMutationInput, JobDispatchUncheckedUpdateManyInput>
    /**
     * Filter which JobDispatches to update
     */
    where?: JobDispatchWhereInput
    /**
     * Limit how many JobDispatches to update.
     */
    limit?: number
  }

  /**
   * JobDispatch upsert
   */
  export type JobDispatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * The filter to search for the JobDispatch to update in case it exists.
     */
    where: JobDispatchWhereUniqueInput
    /**
     * In case the JobDispatch found by the `where` argument doesn't exist, create a new JobDispatch with this data.
     */
    create: XOR<JobDispatchCreateInput, JobDispatchUncheckedCreateInput>
    /**
     * In case the JobDispatch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobDispatchUpdateInput, JobDispatchUncheckedUpdateInput>
  }

  /**
   * JobDispatch delete
   */
  export type JobDispatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
    /**
     * Filter which JobDispatch to delete.
     */
    where: JobDispatchWhereUniqueInput
  }

  /**
   * JobDispatch deleteMany
   */
  export type JobDispatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobDispatches to delete
     */
    where?: JobDispatchWhereInput
    /**
     * Limit how many JobDispatches to delete.
     */
    limit?: number
  }

  /**
   * JobDispatch without action
   */
  export type JobDispatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobDispatch
     */
    select?: JobDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobDispatch
     */
    omit?: JobDispatchOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ApplicantScalarFieldEnum: {
    id: 'id',
    email: 'email',
    phone: 'phone',
    fullName: 'fullName',
    dob: 'dob',
    role: 'role',
    departmentId: 'departmentId',
    passwordHash: 'passwordHash',
    createdAt: 'createdAt'
  };

  export type ApplicantScalarFieldEnum = (typeof ApplicantScalarFieldEnum)[keyof typeof ApplicantScalarFieldEnum]


  export const ApplicationScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    examCycle: 'examCycle',
    prefDistrict1: 'prefDistrict1',
    prefDistrict2: 'prefDistrict2',
    prefDistrict3: 'prefDistrict3',
    needsGroundFloor: 'needsGroundFloor',
    needsScribe: 'needsScribe',
    feeWaiverEligible: 'feeWaiverEligible',
    photoObjectKey: 'photoObjectKey',
    photoSha256: 'photoSha256',
    deptPreferences: 'deptPreferences',
    status: 'status',
    appliedAt: 'appliedAt'
  };

  export type ApplicationScalarFieldEnum = (typeof ApplicationScalarFieldEnum)[keyof typeof ApplicationScalarFieldEnum]


  export const FeeObligationScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    obligationType: 'obligationType',
    referenceId: 'referenceId',
    amountPaise: 'amountPaise',
    status: 'status',
    settledAttemptId: 'settledAttemptId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FeeObligationScalarFieldEnum = (typeof FeeObligationScalarFieldEnum)[keyof typeof FeeObligationScalarFieldEnum]


  export const PaymentAttemptScalarFieldEnum: {
    id: 'id',
    obligationId: 'obligationId',
    idempotencyKey: 'idempotencyKey',
    gatewayOrderId: 'gatewayOrderId',
    gatewayTxnId: 'gatewayTxnId',
    amountPaise: 'amountPaise',
    status: 'status',
    lastQueriedAt: 'lastQueriedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PaymentAttemptScalarFieldEnum = (typeof PaymentAttemptScalarFieldEnum)[keyof typeof PaymentAttemptScalarFieldEnum]


  export const RefundRecordScalarFieldEnum: {
    id: 'id',
    obligationId: 'obligationId',
    attemptId: 'attemptId',
    refundIdempotencyKey: 'refundIdempotencyKey',
    gatewayRefundId: 'gatewayRefundId',
    amountPaise: 'amountPaise',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RefundRecordScalarFieldEnum = (typeof RefundRecordScalarFieldEnum)[keyof typeof RefundRecordScalarFieldEnum]


  export const PaymentGatewayEventScalarFieldEnum: {
    id: 'id',
    attemptId: 'attemptId',
    source: 'source',
    gatewayTxnId: 'gatewayTxnId',
    rawStatus: 'rawStatus',
    payloadJson: 'payloadJson',
    receivedAt: 'receivedAt'
  };

  export type PaymentGatewayEventScalarFieldEnum = (typeof PaymentGatewayEventScalarFieldEnum)[keyof typeof PaymentGatewayEventScalarFieldEnum]


  export const SystemClockStateScalarFieldEnum: {
    id: 'id',
    mode: 'mode',
    offsetMs: 'offsetMs',
    frozenAt: 'frozenAt',
    updatedAt: 'updatedAt'
  };

  export type SystemClockStateScalarFieldEnum = (typeof SystemClockStateScalarFieldEnum)[keyof typeof SystemClockStateScalarFieldEnum]


  export const OutboxEventScalarFieldEnum: {
    id: 'id',
    eventType: 'eventType',
    schemaVersion: 'schemaVersion',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    aggregateSeq: 'aggregateSeq',
    correlationId: 'correlationId',
    causationId: 'causationId',
    payloadJson: 'payloadJson',
    status: 'status',
    occurredAt: 'occurredAt',
    publishedAt: 'publishedAt'
  };

  export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum]


  export const ProcessedEventScalarFieldEnum: {
    eventId: 'eventId',
    consumerGroup: 'consumerGroup',
    processedAt: 'processedAt'
  };

  export type ProcessedEventScalarFieldEnum = (typeof ProcessedEventScalarFieldEnum)[keyof typeof ProcessedEventScalarFieldEnum]


  export const JobDispatchScalarFieldEnum: {
    id: 'id',
    queueName: 'queueName',
    jobName: 'jobName',
    jobId: 'jobId',
    priority: 'priority',
    payloadJson: 'payloadJson',
    status: 'status',
    attempts: 'attempts',
    nextRetryAt: 'nextRetryAt',
    createdAt: 'createdAt',
    enqueuedAt: 'enqueuedAt'
  };

  export type JobDispatchScalarFieldEnum = (typeof JobDispatchScalarFieldEnum)[keyof typeof JobDispatchScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'ApplicationStatus'
   */
  export type EnumApplicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApplicationStatus'>
    


  /**
   * Reference to a field of type 'ApplicationStatus[]'
   */
  export type ListEnumApplicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApplicationStatus[]'>
    


  /**
   * Reference to a field of type 'ObligationType'
   */
  export type EnumObligationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObligationType'>
    


  /**
   * Reference to a field of type 'ObligationType[]'
   */
  export type ListEnumObligationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObligationType[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'ObligationStatus'
   */
  export type EnumObligationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObligationStatus'>
    


  /**
   * Reference to a field of type 'ObligationStatus[]'
   */
  export type ListEnumObligationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObligationStatus[]'>
    


  /**
   * Reference to a field of type 'AttemptStatus'
   */
  export type EnumAttemptStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttemptStatus'>
    


  /**
   * Reference to a field of type 'AttemptStatus[]'
   */
  export type ListEnumAttemptStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttemptStatus[]'>
    


  /**
   * Reference to a field of type 'RefundStatus'
   */
  export type EnumRefundStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RefundStatus'>
    


  /**
   * Reference to a field of type 'RefundStatus[]'
   */
  export type ListEnumRefundStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RefundStatus[]'>
    


  /**
   * Reference to a field of type 'ClockMode'
   */
  export type EnumClockModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClockMode'>
    


  /**
   * Reference to a field of type 'ClockMode[]'
   */
  export type ListEnumClockModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClockMode[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'OutboxStatus'
   */
  export type EnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus'>
    


  /**
   * Reference to a field of type 'OutboxStatus[]'
   */
  export type ListEnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus[]'>
    


  /**
   * Reference to a field of type 'JobDispatchStatus'
   */
  export type EnumJobDispatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobDispatchStatus'>
    


  /**
   * Reference to a field of type 'JobDispatchStatus[]'
   */
  export type ListEnumJobDispatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobDispatchStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ApplicantWhereInput = {
    AND?: ApplicantWhereInput | ApplicantWhereInput[]
    OR?: ApplicantWhereInput[]
    NOT?: ApplicantWhereInput | ApplicantWhereInput[]
    id?: UuidFilter<"Applicant"> | string
    email?: StringFilter<"Applicant"> | string
    phone?: StringFilter<"Applicant"> | string
    fullName?: StringFilter<"Applicant"> | string
    dob?: DateTimeFilter<"Applicant"> | Date | string
    role?: EnumUserRoleFilter<"Applicant"> | $Enums.UserRole
    departmentId?: StringNullableFilter<"Applicant"> | string | null
    passwordHash?: StringFilter<"Applicant"> | string
    createdAt?: DateTimeFilter<"Applicant"> | Date | string
    application?: XOR<ApplicationNullableScalarRelationFilter, ApplicationWhereInput> | null
  }

  export type ApplicantOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    role?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
    application?: ApplicationOrderByWithRelationInput
  }

  export type ApplicantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: ApplicantWhereInput | ApplicantWhereInput[]
    OR?: ApplicantWhereInput[]
    NOT?: ApplicantWhereInput | ApplicantWhereInput[]
    phone?: StringFilter<"Applicant"> | string
    fullName?: StringFilter<"Applicant"> | string
    dob?: DateTimeFilter<"Applicant"> | Date | string
    role?: EnumUserRoleFilter<"Applicant"> | $Enums.UserRole
    departmentId?: StringNullableFilter<"Applicant"> | string | null
    passwordHash?: StringFilter<"Applicant"> | string
    createdAt?: DateTimeFilter<"Applicant"> | Date | string
    application?: XOR<ApplicationNullableScalarRelationFilter, ApplicationWhereInput> | null
  }, "id" | "email">

  export type ApplicantOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    role?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
    _count?: ApplicantCountOrderByAggregateInput
    _max?: ApplicantMaxOrderByAggregateInput
    _min?: ApplicantMinOrderByAggregateInput
  }

  export type ApplicantScalarWhereWithAggregatesInput = {
    AND?: ApplicantScalarWhereWithAggregatesInput | ApplicantScalarWhereWithAggregatesInput[]
    OR?: ApplicantScalarWhereWithAggregatesInput[]
    NOT?: ApplicantScalarWhereWithAggregatesInput | ApplicantScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Applicant"> | string
    email?: StringWithAggregatesFilter<"Applicant"> | string
    phone?: StringWithAggregatesFilter<"Applicant"> | string
    fullName?: StringWithAggregatesFilter<"Applicant"> | string
    dob?: DateTimeWithAggregatesFilter<"Applicant"> | Date | string
    role?: EnumUserRoleWithAggregatesFilter<"Applicant"> | $Enums.UserRole
    departmentId?: StringNullableWithAggregatesFilter<"Applicant"> | string | null
    passwordHash?: StringWithAggregatesFilter<"Applicant"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Applicant"> | Date | string
  }

  export type ApplicationWhereInput = {
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    id?: UuidFilter<"Application"> | string
    applicantId?: UuidFilter<"Application"> | string
    examCycle?: StringFilter<"Application"> | string
    prefDistrict1?: StringFilter<"Application"> | string
    prefDistrict2?: StringFilter<"Application"> | string
    prefDistrict3?: StringFilter<"Application"> | string
    needsGroundFloor?: BoolFilter<"Application"> | boolean
    needsScribe?: BoolFilter<"Application"> | boolean
    feeWaiverEligible?: BoolFilter<"Application"> | boolean
    photoObjectKey?: StringNullableFilter<"Application"> | string | null
    photoSha256?: StringNullableFilter<"Application"> | string | null
    deptPreferences?: JsonFilter<"Application">
    status?: EnumApplicationStatusFilter<"Application"> | $Enums.ApplicationStatus
    appliedAt?: DateTimeFilter<"Application"> | Date | string
    applicant?: XOR<ApplicantScalarRelationFilter, ApplicantWhereInput>
  }

  export type ApplicationOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    feeWaiverEligible?: SortOrder
    photoObjectKey?: SortOrderInput | SortOrder
    photoSha256?: SortOrderInput | SortOrder
    deptPreferences?: SortOrder
    status?: SortOrder
    appliedAt?: SortOrder
    applicant?: ApplicantOrderByWithRelationInput
  }

  export type ApplicationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId?: string
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    examCycle?: StringFilter<"Application"> | string
    prefDistrict1?: StringFilter<"Application"> | string
    prefDistrict2?: StringFilter<"Application"> | string
    prefDistrict3?: StringFilter<"Application"> | string
    needsGroundFloor?: BoolFilter<"Application"> | boolean
    needsScribe?: BoolFilter<"Application"> | boolean
    feeWaiverEligible?: BoolFilter<"Application"> | boolean
    photoObjectKey?: StringNullableFilter<"Application"> | string | null
    photoSha256?: StringNullableFilter<"Application"> | string | null
    deptPreferences?: JsonFilter<"Application">
    status?: EnumApplicationStatusFilter<"Application"> | $Enums.ApplicationStatus
    appliedAt?: DateTimeFilter<"Application"> | Date | string
    applicant?: XOR<ApplicantScalarRelationFilter, ApplicantWhereInput>
  }, "id" | "applicantId">

  export type ApplicationOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    feeWaiverEligible?: SortOrder
    photoObjectKey?: SortOrderInput | SortOrder
    photoSha256?: SortOrderInput | SortOrder
    deptPreferences?: SortOrder
    status?: SortOrder
    appliedAt?: SortOrder
    _count?: ApplicationCountOrderByAggregateInput
    _max?: ApplicationMaxOrderByAggregateInput
    _min?: ApplicationMinOrderByAggregateInput
  }

  export type ApplicationScalarWhereWithAggregatesInput = {
    AND?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    OR?: ApplicationScalarWhereWithAggregatesInput[]
    NOT?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Application"> | string
    applicantId?: UuidWithAggregatesFilter<"Application"> | string
    examCycle?: StringWithAggregatesFilter<"Application"> | string
    prefDistrict1?: StringWithAggregatesFilter<"Application"> | string
    prefDistrict2?: StringWithAggregatesFilter<"Application"> | string
    prefDistrict3?: StringWithAggregatesFilter<"Application"> | string
    needsGroundFloor?: BoolWithAggregatesFilter<"Application"> | boolean
    needsScribe?: BoolWithAggregatesFilter<"Application"> | boolean
    feeWaiverEligible?: BoolWithAggregatesFilter<"Application"> | boolean
    photoObjectKey?: StringNullableWithAggregatesFilter<"Application"> | string | null
    photoSha256?: StringNullableWithAggregatesFilter<"Application"> | string | null
    deptPreferences?: JsonWithAggregatesFilter<"Application">
    status?: EnumApplicationStatusWithAggregatesFilter<"Application"> | $Enums.ApplicationStatus
    appliedAt?: DateTimeWithAggregatesFilter<"Application"> | Date | string
  }

  export type FeeObligationWhereInput = {
    AND?: FeeObligationWhereInput | FeeObligationWhereInput[]
    OR?: FeeObligationWhereInput[]
    NOT?: FeeObligationWhereInput | FeeObligationWhereInput[]
    id?: UuidFilter<"FeeObligation"> | string
    applicantId?: UuidFilter<"FeeObligation"> | string
    obligationType?: EnumObligationTypeFilter<"FeeObligation"> | $Enums.ObligationType
    referenceId?: StringFilter<"FeeObligation"> | string
    amountPaise?: IntFilter<"FeeObligation"> | number
    status?: EnumObligationStatusFilter<"FeeObligation"> | $Enums.ObligationStatus
    settledAttemptId?: UuidNullableFilter<"FeeObligation"> | string | null
    createdAt?: DateTimeFilter<"FeeObligation"> | Date | string
    updatedAt?: DateTimeFilter<"FeeObligation"> | Date | string
    attempts?: PaymentAttemptListRelationFilter
    refund?: XOR<RefundRecordNullableScalarRelationFilter, RefundRecordWhereInput> | null
  }

  export type FeeObligationOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    obligationType?: SortOrder
    referenceId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    settledAttemptId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    attempts?: PaymentAttemptOrderByRelationAggregateInput
    refund?: RefundRecordOrderByWithRelationInput
  }

  export type FeeObligationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId_obligationType_referenceId?: FeeObligationApplicantIdObligationTypeReferenceIdCompoundUniqueInput
    AND?: FeeObligationWhereInput | FeeObligationWhereInput[]
    OR?: FeeObligationWhereInput[]
    NOT?: FeeObligationWhereInput | FeeObligationWhereInput[]
    applicantId?: UuidFilter<"FeeObligation"> | string
    obligationType?: EnumObligationTypeFilter<"FeeObligation"> | $Enums.ObligationType
    referenceId?: StringFilter<"FeeObligation"> | string
    amountPaise?: IntFilter<"FeeObligation"> | number
    status?: EnumObligationStatusFilter<"FeeObligation"> | $Enums.ObligationStatus
    settledAttemptId?: UuidNullableFilter<"FeeObligation"> | string | null
    createdAt?: DateTimeFilter<"FeeObligation"> | Date | string
    updatedAt?: DateTimeFilter<"FeeObligation"> | Date | string
    attempts?: PaymentAttemptListRelationFilter
    refund?: XOR<RefundRecordNullableScalarRelationFilter, RefundRecordWhereInput> | null
  }, "id" | "applicantId_obligationType_referenceId">

  export type FeeObligationOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    obligationType?: SortOrder
    referenceId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    settledAttemptId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FeeObligationCountOrderByAggregateInput
    _avg?: FeeObligationAvgOrderByAggregateInput
    _max?: FeeObligationMaxOrderByAggregateInput
    _min?: FeeObligationMinOrderByAggregateInput
    _sum?: FeeObligationSumOrderByAggregateInput
  }

  export type FeeObligationScalarWhereWithAggregatesInput = {
    AND?: FeeObligationScalarWhereWithAggregatesInput | FeeObligationScalarWhereWithAggregatesInput[]
    OR?: FeeObligationScalarWhereWithAggregatesInput[]
    NOT?: FeeObligationScalarWhereWithAggregatesInput | FeeObligationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"FeeObligation"> | string
    applicantId?: UuidWithAggregatesFilter<"FeeObligation"> | string
    obligationType?: EnumObligationTypeWithAggregatesFilter<"FeeObligation"> | $Enums.ObligationType
    referenceId?: StringWithAggregatesFilter<"FeeObligation"> | string
    amountPaise?: IntWithAggregatesFilter<"FeeObligation"> | number
    status?: EnumObligationStatusWithAggregatesFilter<"FeeObligation"> | $Enums.ObligationStatus
    settledAttemptId?: UuidNullableWithAggregatesFilter<"FeeObligation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"FeeObligation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FeeObligation"> | Date | string
  }

  export type PaymentAttemptWhereInput = {
    AND?: PaymentAttemptWhereInput | PaymentAttemptWhereInput[]
    OR?: PaymentAttemptWhereInput[]
    NOT?: PaymentAttemptWhereInput | PaymentAttemptWhereInput[]
    id?: UuidFilter<"PaymentAttempt"> | string
    obligationId?: UuidFilter<"PaymentAttempt"> | string
    idempotencyKey?: StringFilter<"PaymentAttempt"> | string
    gatewayOrderId?: StringNullableFilter<"PaymentAttempt"> | string | null
    gatewayTxnId?: StringNullableFilter<"PaymentAttempt"> | string | null
    amountPaise?: IntFilter<"PaymentAttempt"> | number
    status?: EnumAttemptStatusFilter<"PaymentAttempt"> | $Enums.AttemptStatus
    lastQueriedAt?: DateTimeNullableFilter<"PaymentAttempt"> | Date | string | null
    createdAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
    updatedAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
    obligation?: XOR<FeeObligationScalarRelationFilter, FeeObligationWhereInput>
  }

  export type PaymentAttemptOrderByWithRelationInput = {
    id?: SortOrder
    obligationId?: SortOrder
    idempotencyKey?: SortOrder
    gatewayOrderId?: SortOrderInput | SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    lastQueriedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    obligation?: FeeObligationOrderByWithRelationInput
  }

  export type PaymentAttemptWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    idempotencyKey?: string
    AND?: PaymentAttemptWhereInput | PaymentAttemptWhereInput[]
    OR?: PaymentAttemptWhereInput[]
    NOT?: PaymentAttemptWhereInput | PaymentAttemptWhereInput[]
    obligationId?: UuidFilter<"PaymentAttempt"> | string
    gatewayOrderId?: StringNullableFilter<"PaymentAttempt"> | string | null
    gatewayTxnId?: StringNullableFilter<"PaymentAttempt"> | string | null
    amountPaise?: IntFilter<"PaymentAttempt"> | number
    status?: EnumAttemptStatusFilter<"PaymentAttempt"> | $Enums.AttemptStatus
    lastQueriedAt?: DateTimeNullableFilter<"PaymentAttempt"> | Date | string | null
    createdAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
    updatedAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
    obligation?: XOR<FeeObligationScalarRelationFilter, FeeObligationWhereInput>
  }, "id" | "idempotencyKey">

  export type PaymentAttemptOrderByWithAggregationInput = {
    id?: SortOrder
    obligationId?: SortOrder
    idempotencyKey?: SortOrder
    gatewayOrderId?: SortOrderInput | SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    lastQueriedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PaymentAttemptCountOrderByAggregateInput
    _avg?: PaymentAttemptAvgOrderByAggregateInput
    _max?: PaymentAttemptMaxOrderByAggregateInput
    _min?: PaymentAttemptMinOrderByAggregateInput
    _sum?: PaymentAttemptSumOrderByAggregateInput
  }

  export type PaymentAttemptScalarWhereWithAggregatesInput = {
    AND?: PaymentAttemptScalarWhereWithAggregatesInput | PaymentAttemptScalarWhereWithAggregatesInput[]
    OR?: PaymentAttemptScalarWhereWithAggregatesInput[]
    NOT?: PaymentAttemptScalarWhereWithAggregatesInput | PaymentAttemptScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"PaymentAttempt"> | string
    obligationId?: UuidWithAggregatesFilter<"PaymentAttempt"> | string
    idempotencyKey?: StringWithAggregatesFilter<"PaymentAttempt"> | string
    gatewayOrderId?: StringNullableWithAggregatesFilter<"PaymentAttempt"> | string | null
    gatewayTxnId?: StringNullableWithAggregatesFilter<"PaymentAttempt"> | string | null
    amountPaise?: IntWithAggregatesFilter<"PaymentAttempt"> | number
    status?: EnumAttemptStatusWithAggregatesFilter<"PaymentAttempt"> | $Enums.AttemptStatus
    lastQueriedAt?: DateTimeNullableWithAggregatesFilter<"PaymentAttempt"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PaymentAttempt"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PaymentAttempt"> | Date | string
  }

  export type RefundRecordWhereInput = {
    AND?: RefundRecordWhereInput | RefundRecordWhereInput[]
    OR?: RefundRecordWhereInput[]
    NOT?: RefundRecordWhereInput | RefundRecordWhereInput[]
    id?: UuidFilter<"RefundRecord"> | string
    obligationId?: UuidFilter<"RefundRecord"> | string
    attemptId?: UuidFilter<"RefundRecord"> | string
    refundIdempotencyKey?: StringFilter<"RefundRecord"> | string
    gatewayRefundId?: StringNullableFilter<"RefundRecord"> | string | null
    amountPaise?: IntFilter<"RefundRecord"> | number
    status?: EnumRefundStatusFilter<"RefundRecord"> | $Enums.RefundStatus
    createdAt?: DateTimeFilter<"RefundRecord"> | Date | string
    updatedAt?: DateTimeFilter<"RefundRecord"> | Date | string
    obligation?: XOR<FeeObligationScalarRelationFilter, FeeObligationWhereInput>
  }

  export type RefundRecordOrderByWithRelationInput = {
    id?: SortOrder
    obligationId?: SortOrder
    attemptId?: SortOrder
    refundIdempotencyKey?: SortOrder
    gatewayRefundId?: SortOrderInput | SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    obligation?: FeeObligationOrderByWithRelationInput
  }

  export type RefundRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    obligationId?: string
    refundIdempotencyKey?: string
    AND?: RefundRecordWhereInput | RefundRecordWhereInput[]
    OR?: RefundRecordWhereInput[]
    NOT?: RefundRecordWhereInput | RefundRecordWhereInput[]
    attemptId?: UuidFilter<"RefundRecord"> | string
    gatewayRefundId?: StringNullableFilter<"RefundRecord"> | string | null
    amountPaise?: IntFilter<"RefundRecord"> | number
    status?: EnumRefundStatusFilter<"RefundRecord"> | $Enums.RefundStatus
    createdAt?: DateTimeFilter<"RefundRecord"> | Date | string
    updatedAt?: DateTimeFilter<"RefundRecord"> | Date | string
    obligation?: XOR<FeeObligationScalarRelationFilter, FeeObligationWhereInput>
  }, "id" | "obligationId" | "refundIdempotencyKey">

  export type RefundRecordOrderByWithAggregationInput = {
    id?: SortOrder
    obligationId?: SortOrder
    attemptId?: SortOrder
    refundIdempotencyKey?: SortOrder
    gatewayRefundId?: SortOrderInput | SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RefundRecordCountOrderByAggregateInput
    _avg?: RefundRecordAvgOrderByAggregateInput
    _max?: RefundRecordMaxOrderByAggregateInput
    _min?: RefundRecordMinOrderByAggregateInput
    _sum?: RefundRecordSumOrderByAggregateInput
  }

  export type RefundRecordScalarWhereWithAggregatesInput = {
    AND?: RefundRecordScalarWhereWithAggregatesInput | RefundRecordScalarWhereWithAggregatesInput[]
    OR?: RefundRecordScalarWhereWithAggregatesInput[]
    NOT?: RefundRecordScalarWhereWithAggregatesInput | RefundRecordScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"RefundRecord"> | string
    obligationId?: UuidWithAggregatesFilter<"RefundRecord"> | string
    attemptId?: UuidWithAggregatesFilter<"RefundRecord"> | string
    refundIdempotencyKey?: StringWithAggregatesFilter<"RefundRecord"> | string
    gatewayRefundId?: StringNullableWithAggregatesFilter<"RefundRecord"> | string | null
    amountPaise?: IntWithAggregatesFilter<"RefundRecord"> | number
    status?: EnumRefundStatusWithAggregatesFilter<"RefundRecord"> | $Enums.RefundStatus
    createdAt?: DateTimeWithAggregatesFilter<"RefundRecord"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RefundRecord"> | Date | string
  }

  export type PaymentGatewayEventWhereInput = {
    AND?: PaymentGatewayEventWhereInput | PaymentGatewayEventWhereInput[]
    OR?: PaymentGatewayEventWhereInput[]
    NOT?: PaymentGatewayEventWhereInput | PaymentGatewayEventWhereInput[]
    id?: UuidFilter<"PaymentGatewayEvent"> | string
    attemptId?: UuidNullableFilter<"PaymentGatewayEvent"> | string | null
    source?: StringFilter<"PaymentGatewayEvent"> | string
    gatewayTxnId?: StringNullableFilter<"PaymentGatewayEvent"> | string | null
    rawStatus?: StringFilter<"PaymentGatewayEvent"> | string
    payloadJson?: JsonFilter<"PaymentGatewayEvent">
    receivedAt?: DateTimeFilter<"PaymentGatewayEvent"> | Date | string
  }

  export type PaymentGatewayEventOrderByWithRelationInput = {
    id?: SortOrder
    attemptId?: SortOrderInput | SortOrder
    source?: SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    rawStatus?: SortOrder
    payloadJson?: SortOrder
    receivedAt?: SortOrder
  }

  export type PaymentGatewayEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentGatewayEventWhereInput | PaymentGatewayEventWhereInput[]
    OR?: PaymentGatewayEventWhereInput[]
    NOT?: PaymentGatewayEventWhereInput | PaymentGatewayEventWhereInput[]
    attemptId?: UuidNullableFilter<"PaymentGatewayEvent"> | string | null
    source?: StringFilter<"PaymentGatewayEvent"> | string
    gatewayTxnId?: StringNullableFilter<"PaymentGatewayEvent"> | string | null
    rawStatus?: StringFilter<"PaymentGatewayEvent"> | string
    payloadJson?: JsonFilter<"PaymentGatewayEvent">
    receivedAt?: DateTimeFilter<"PaymentGatewayEvent"> | Date | string
  }, "id">

  export type PaymentGatewayEventOrderByWithAggregationInput = {
    id?: SortOrder
    attemptId?: SortOrderInput | SortOrder
    source?: SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    rawStatus?: SortOrder
    payloadJson?: SortOrder
    receivedAt?: SortOrder
    _count?: PaymentGatewayEventCountOrderByAggregateInput
    _max?: PaymentGatewayEventMaxOrderByAggregateInput
    _min?: PaymentGatewayEventMinOrderByAggregateInput
  }

  export type PaymentGatewayEventScalarWhereWithAggregatesInput = {
    AND?: PaymentGatewayEventScalarWhereWithAggregatesInput | PaymentGatewayEventScalarWhereWithAggregatesInput[]
    OR?: PaymentGatewayEventScalarWhereWithAggregatesInput[]
    NOT?: PaymentGatewayEventScalarWhereWithAggregatesInput | PaymentGatewayEventScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"PaymentGatewayEvent"> | string
    attemptId?: UuidNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null
    source?: StringWithAggregatesFilter<"PaymentGatewayEvent"> | string
    gatewayTxnId?: StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null
    rawStatus?: StringWithAggregatesFilter<"PaymentGatewayEvent"> | string
    payloadJson?: JsonWithAggregatesFilter<"PaymentGatewayEvent">
    receivedAt?: DateTimeWithAggregatesFilter<"PaymentGatewayEvent"> | Date | string
  }

  export type SystemClockStateWhereInput = {
    AND?: SystemClockStateWhereInput | SystemClockStateWhereInput[]
    OR?: SystemClockStateWhereInput[]
    NOT?: SystemClockStateWhereInput | SystemClockStateWhereInput[]
    id?: IntFilter<"SystemClockState"> | number
    mode?: EnumClockModeFilter<"SystemClockState"> | $Enums.ClockMode
    offsetMs?: BigIntFilter<"SystemClockState"> | bigint | number
    frozenAt?: DateTimeNullableFilter<"SystemClockState"> | Date | string | null
    updatedAt?: DateTimeFilter<"SystemClockState"> | Date | string
  }

  export type SystemClockStateOrderByWithRelationInput = {
    id?: SortOrder
    mode?: SortOrder
    offsetMs?: SortOrder
    frozenAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
  }

  export type SystemClockStateWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SystemClockStateWhereInput | SystemClockStateWhereInput[]
    OR?: SystemClockStateWhereInput[]
    NOT?: SystemClockStateWhereInput | SystemClockStateWhereInput[]
    mode?: EnumClockModeFilter<"SystemClockState"> | $Enums.ClockMode
    offsetMs?: BigIntFilter<"SystemClockState"> | bigint | number
    frozenAt?: DateTimeNullableFilter<"SystemClockState"> | Date | string | null
    updatedAt?: DateTimeFilter<"SystemClockState"> | Date | string
  }, "id">

  export type SystemClockStateOrderByWithAggregationInput = {
    id?: SortOrder
    mode?: SortOrder
    offsetMs?: SortOrder
    frozenAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: SystemClockStateCountOrderByAggregateInput
    _avg?: SystemClockStateAvgOrderByAggregateInput
    _max?: SystemClockStateMaxOrderByAggregateInput
    _min?: SystemClockStateMinOrderByAggregateInput
    _sum?: SystemClockStateSumOrderByAggregateInput
  }

  export type SystemClockStateScalarWhereWithAggregatesInput = {
    AND?: SystemClockStateScalarWhereWithAggregatesInput | SystemClockStateScalarWhereWithAggregatesInput[]
    OR?: SystemClockStateScalarWhereWithAggregatesInput[]
    NOT?: SystemClockStateScalarWhereWithAggregatesInput | SystemClockStateScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SystemClockState"> | number
    mode?: EnumClockModeWithAggregatesFilter<"SystemClockState"> | $Enums.ClockMode
    offsetMs?: BigIntWithAggregatesFilter<"SystemClockState"> | bigint | number
    frozenAt?: DateTimeNullableWithAggregatesFilter<"SystemClockState"> | Date | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"SystemClockState"> | Date | string
  }

  export type OutboxEventWhereInput = {
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    id?: UuidFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    schemaVersion?: IntFilter<"OutboxEvent"> | number
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    aggregateSeq?: BigIntFilter<"OutboxEvent"> | bigint | number
    correlationId?: StringFilter<"OutboxEvent"> | string
    causationId?: StringNullableFilter<"OutboxEvent"> | string | null
    payloadJson?: JsonFilter<"OutboxEvent">
    status?: EnumOutboxStatusFilter<"OutboxEvent"> | $Enums.OutboxStatus
    occurredAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }

  export type OutboxEventOrderByWithRelationInput = {
    id?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    causationId?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
  }

  export type OutboxEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    eventType?: StringFilter<"OutboxEvent"> | string
    schemaVersion?: IntFilter<"OutboxEvent"> | number
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    aggregateSeq?: BigIntFilter<"OutboxEvent"> | bigint | number
    correlationId?: StringFilter<"OutboxEvent"> | string
    causationId?: StringNullableFilter<"OutboxEvent"> | string | null
    payloadJson?: JsonFilter<"OutboxEvent">
    status?: EnumOutboxStatusFilter<"OutboxEvent"> | $Enums.OutboxStatus
    occurredAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }, "id">

  export type OutboxEventOrderByWithAggregationInput = {
    id?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    causationId?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    _count?: OutboxEventCountOrderByAggregateInput
    _avg?: OutboxEventAvgOrderByAggregateInput
    _max?: OutboxEventMaxOrderByAggregateInput
    _min?: OutboxEventMinOrderByAggregateInput
    _sum?: OutboxEventSumOrderByAggregateInput
  }

  export type OutboxEventScalarWhereWithAggregatesInput = {
    AND?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    OR?: OutboxEventScalarWhereWithAggregatesInput[]
    NOT?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OutboxEvent"> | string
    eventType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    schemaVersion?: IntWithAggregatesFilter<"OutboxEvent"> | number
    aggregateType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateSeq?: BigIntWithAggregatesFilter<"OutboxEvent"> | bigint | number
    correlationId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    causationId?: StringNullableWithAggregatesFilter<"OutboxEvent"> | string | null
    payloadJson?: JsonWithAggregatesFilter<"OutboxEvent">
    status?: EnumOutboxStatusWithAggregatesFilter<"OutboxEvent"> | $Enums.OutboxStatus
    occurredAt?: DateTimeWithAggregatesFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableWithAggregatesFilter<"OutboxEvent"> | Date | string | null
  }

  export type ProcessedEventWhereInput = {
    AND?: ProcessedEventWhereInput | ProcessedEventWhereInput[]
    OR?: ProcessedEventWhereInput[]
    NOT?: ProcessedEventWhereInput | ProcessedEventWhereInput[]
    eventId?: UuidFilter<"ProcessedEvent"> | string
    consumerGroup?: StringFilter<"ProcessedEvent"> | string
    processedAt?: DateTimeFilter<"ProcessedEvent"> | Date | string
  }

  export type ProcessedEventOrderByWithRelationInput = {
    eventId?: SortOrder
    consumerGroup?: SortOrder
    processedAt?: SortOrder
  }

  export type ProcessedEventWhereUniqueInput = Prisma.AtLeast<{
    eventId_consumerGroup?: ProcessedEventEventIdConsumerGroupCompoundUniqueInput
    AND?: ProcessedEventWhereInput | ProcessedEventWhereInput[]
    OR?: ProcessedEventWhereInput[]
    NOT?: ProcessedEventWhereInput | ProcessedEventWhereInput[]
    eventId?: UuidFilter<"ProcessedEvent"> | string
    consumerGroup?: StringFilter<"ProcessedEvent"> | string
    processedAt?: DateTimeFilter<"ProcessedEvent"> | Date | string
  }, "eventId_consumerGroup">

  export type ProcessedEventOrderByWithAggregationInput = {
    eventId?: SortOrder
    consumerGroup?: SortOrder
    processedAt?: SortOrder
    _count?: ProcessedEventCountOrderByAggregateInput
    _max?: ProcessedEventMaxOrderByAggregateInput
    _min?: ProcessedEventMinOrderByAggregateInput
  }

  export type ProcessedEventScalarWhereWithAggregatesInput = {
    AND?: ProcessedEventScalarWhereWithAggregatesInput | ProcessedEventScalarWhereWithAggregatesInput[]
    OR?: ProcessedEventScalarWhereWithAggregatesInput[]
    NOT?: ProcessedEventScalarWhereWithAggregatesInput | ProcessedEventScalarWhereWithAggregatesInput[]
    eventId?: UuidWithAggregatesFilter<"ProcessedEvent"> | string
    consumerGroup?: StringWithAggregatesFilter<"ProcessedEvent"> | string
    processedAt?: DateTimeWithAggregatesFilter<"ProcessedEvent"> | Date | string
  }

  export type JobDispatchWhereInput = {
    AND?: JobDispatchWhereInput | JobDispatchWhereInput[]
    OR?: JobDispatchWhereInput[]
    NOT?: JobDispatchWhereInput | JobDispatchWhereInput[]
    id?: UuidFilter<"JobDispatch"> | string
    queueName?: StringFilter<"JobDispatch"> | string
    jobName?: StringFilter<"JobDispatch"> | string
    jobId?: StringFilter<"JobDispatch"> | string
    priority?: IntFilter<"JobDispatch"> | number
    payloadJson?: JsonFilter<"JobDispatch">
    status?: EnumJobDispatchStatusFilter<"JobDispatch"> | $Enums.JobDispatchStatus
    attempts?: IntFilter<"JobDispatch"> | number
    nextRetryAt?: DateTimeNullableFilter<"JobDispatch"> | Date | string | null
    createdAt?: DateTimeFilter<"JobDispatch"> | Date | string
    enqueuedAt?: DateTimeNullableFilter<"JobDispatch"> | Date | string | null
  }

  export type JobDispatchOrderByWithRelationInput = {
    id?: SortOrder
    queueName?: SortOrder
    jobName?: SortOrder
    jobId?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    enqueuedAt?: SortOrderInput | SortOrder
  }

  export type JobDispatchWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    jobId?: string
    AND?: JobDispatchWhereInput | JobDispatchWhereInput[]
    OR?: JobDispatchWhereInput[]
    NOT?: JobDispatchWhereInput | JobDispatchWhereInput[]
    queueName?: StringFilter<"JobDispatch"> | string
    jobName?: StringFilter<"JobDispatch"> | string
    priority?: IntFilter<"JobDispatch"> | number
    payloadJson?: JsonFilter<"JobDispatch">
    status?: EnumJobDispatchStatusFilter<"JobDispatch"> | $Enums.JobDispatchStatus
    attempts?: IntFilter<"JobDispatch"> | number
    nextRetryAt?: DateTimeNullableFilter<"JobDispatch"> | Date | string | null
    createdAt?: DateTimeFilter<"JobDispatch"> | Date | string
    enqueuedAt?: DateTimeNullableFilter<"JobDispatch"> | Date | string | null
  }, "id" | "jobId">

  export type JobDispatchOrderByWithAggregationInput = {
    id?: SortOrder
    queueName?: SortOrder
    jobName?: SortOrder
    jobId?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    enqueuedAt?: SortOrderInput | SortOrder
    _count?: JobDispatchCountOrderByAggregateInput
    _avg?: JobDispatchAvgOrderByAggregateInput
    _max?: JobDispatchMaxOrderByAggregateInput
    _min?: JobDispatchMinOrderByAggregateInput
    _sum?: JobDispatchSumOrderByAggregateInput
  }

  export type JobDispatchScalarWhereWithAggregatesInput = {
    AND?: JobDispatchScalarWhereWithAggregatesInput | JobDispatchScalarWhereWithAggregatesInput[]
    OR?: JobDispatchScalarWhereWithAggregatesInput[]
    NOT?: JobDispatchScalarWhereWithAggregatesInput | JobDispatchScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"JobDispatch"> | string
    queueName?: StringWithAggregatesFilter<"JobDispatch"> | string
    jobName?: StringWithAggregatesFilter<"JobDispatch"> | string
    jobId?: StringWithAggregatesFilter<"JobDispatch"> | string
    priority?: IntWithAggregatesFilter<"JobDispatch"> | number
    payloadJson?: JsonWithAggregatesFilter<"JobDispatch">
    status?: EnumJobDispatchStatusWithAggregatesFilter<"JobDispatch"> | $Enums.JobDispatchStatus
    attempts?: IntWithAggregatesFilter<"JobDispatch"> | number
    nextRetryAt?: DateTimeNullableWithAggregatesFilter<"JobDispatch"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"JobDispatch"> | Date | string
    enqueuedAt?: DateTimeNullableWithAggregatesFilter<"JobDispatch"> | Date | string | null
  }

  export type ApplicantCreateInput = {
    id?: string
    email: string
    phone: string
    fullName: string
    dob: Date | string
    role?: $Enums.UserRole
    departmentId?: string | null
    passwordHash: string
    createdAt?: Date | string
    application?: ApplicationCreateNestedOneWithoutApplicantInput
  }

  export type ApplicantUncheckedCreateInput = {
    id?: string
    email: string
    phone: string
    fullName: string
    dob: Date | string
    role?: $Enums.UserRole
    departmentId?: string | null
    passwordHash: string
    createdAt?: Date | string
    application?: ApplicationUncheckedCreateNestedOneWithoutApplicantInput
  }

  export type ApplicantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    application?: ApplicationUpdateOneWithoutApplicantNestedInput
  }

  export type ApplicantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    application?: ApplicationUncheckedUpdateOneWithoutApplicantNestedInput
  }

  export type ApplicantCreateManyInput = {
    id?: string
    email: string
    phone: string
    fullName: string
    dob: Date | string
    role?: $Enums.UserRole
    departmentId?: string | null
    passwordHash: string
    createdAt?: Date | string
  }

  export type ApplicantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationCreateInput = {
    id?: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ApplicationStatus
    appliedAt?: Date | string
    applicant: ApplicantCreateNestedOneWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateInput = {
    id?: string
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ApplicationStatus
    appliedAt?: Date | string
  }

  export type ApplicationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applicant?: ApplicantUpdateOneRequiredWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationCreateManyInput = {
    id?: string
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ApplicationStatus
    appliedAt?: Date | string
  }

  export type ApplicationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FeeObligationCreateInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    attempts?: PaymentAttemptCreateNestedManyWithoutObligationInput
    refund?: RefundRecordCreateNestedOneWithoutObligationInput
  }

  export type FeeObligationUncheckedCreateInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    attempts?: PaymentAttemptUncheckedCreateNestedManyWithoutObligationInput
    refund?: RefundRecordUncheckedCreateNestedOneWithoutObligationInput
  }

  export type FeeObligationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attempts?: PaymentAttemptUpdateManyWithoutObligationNestedInput
    refund?: RefundRecordUpdateOneWithoutObligationNestedInput
  }

  export type FeeObligationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attempts?: PaymentAttemptUncheckedUpdateManyWithoutObligationNestedInput
    refund?: RefundRecordUncheckedUpdateOneWithoutObligationNestedInput
  }

  export type FeeObligationCreateManyInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FeeObligationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FeeObligationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptCreateInput = {
    id?: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    obligation: FeeObligationCreateNestedOneWithoutAttemptsInput
  }

  export type PaymentAttemptUncheckedCreateInput = {
    id?: string
    obligationId: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentAttemptUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    obligation?: FeeObligationUpdateOneRequiredWithoutAttemptsNestedInput
  }

  export type PaymentAttemptUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    obligationId?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptCreateManyInput = {
    id?: string
    obligationId: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentAttemptUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    obligationId?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundRecordCreateInput = {
    id?: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId?: string | null
    amountPaise: number
    status?: $Enums.RefundStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    obligation: FeeObligationCreateNestedOneWithoutRefundInput
  }

  export type RefundRecordUncheckedCreateInput = {
    id?: string
    obligationId: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId?: string | null
    amountPaise: number
    status?: $Enums.RefundStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RefundRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    obligation?: FeeObligationUpdateOneRequiredWithoutRefundNestedInput
  }

  export type RefundRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    obligationId?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundRecordCreateManyInput = {
    id?: string
    obligationId: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId?: string | null
    amountPaise: number
    status?: $Enums.RefundStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RefundRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    obligationId?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentGatewayEventCreateInput = {
    id?: string
    attemptId?: string | null
    source: string
    gatewayTxnId?: string | null
    rawStatus: string
    payloadJson: JsonNullValueInput | InputJsonValue
    receivedAt?: Date | string
  }

  export type PaymentGatewayEventUncheckedCreateInput = {
    id?: string
    attemptId?: string | null
    source: string
    gatewayTxnId?: string | null
    rawStatus: string
    payloadJson: JsonNullValueInput | InputJsonValue
    receivedAt?: Date | string
  }

  export type PaymentGatewayEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: NullableStringFieldUpdateOperationsInput | string | null
    source?: StringFieldUpdateOperationsInput | string
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    rawStatus?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentGatewayEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: NullableStringFieldUpdateOperationsInput | string | null
    source?: StringFieldUpdateOperationsInput | string
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    rawStatus?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentGatewayEventCreateManyInput = {
    id?: string
    attemptId?: string | null
    source: string
    gatewayTxnId?: string | null
    rawStatus: string
    payloadJson: JsonNullValueInput | InputJsonValue
    receivedAt?: Date | string
  }

  export type PaymentGatewayEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: NullableStringFieldUpdateOperationsInput | string | null
    source?: StringFieldUpdateOperationsInput | string
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    rawStatus?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentGatewayEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: NullableStringFieldUpdateOperationsInput | string | null
    source?: StringFieldUpdateOperationsInput | string
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    rawStatus?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemClockStateCreateInput = {
    id?: number
    mode?: $Enums.ClockMode
    offsetMs?: bigint | number
    frozenAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type SystemClockStateUncheckedCreateInput = {
    id?: number
    mode?: $Enums.ClockMode
    offsetMs?: bigint | number
    frozenAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type SystemClockStateUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    mode?: EnumClockModeFieldUpdateOperationsInput | $Enums.ClockMode
    offsetMs?: BigIntFieldUpdateOperationsInput | bigint | number
    frozenAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemClockStateUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    mode?: EnumClockModeFieldUpdateOperationsInput | $Enums.ClockMode
    offsetMs?: BigIntFieldUpdateOperationsInput | bigint | number
    frozenAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemClockStateCreateManyInput = {
    id?: number
    mode?: $Enums.ClockMode
    offsetMs?: bigint | number
    frozenAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type SystemClockStateUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    mode?: EnumClockModeFieldUpdateOperationsInput | $Enums.ClockMode
    offsetMs?: BigIntFieldUpdateOperationsInput | bigint | number
    frozenAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemClockStateUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    mode?: EnumClockModeFieldUpdateOperationsInput | $Enums.ClockMode
    offsetMs?: BigIntFieldUpdateOperationsInput | bigint | number
    frozenAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutboxEventCreateInput = {
    id?: string
    eventType: string
    schemaVersion?: number
    aggregateType: string
    aggregateId: string
    aggregateSeq?: bigint | number
    correlationId: string
    causationId?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    occurredAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEventUncheckedCreateInput = {
    id?: string
    eventType: string
    schemaVersion?: number
    aggregateType: string
    aggregateId: string
    aggregateSeq?: bigint | number
    correlationId: string
    causationId?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    occurredAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    causationId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    causationId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventCreateManyInput = {
    id?: string
    eventType: string
    schemaVersion?: number
    aggregateType: string
    aggregateId: string
    aggregateSeq?: bigint | number
    correlationId: string
    causationId?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    occurredAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    causationId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    causationId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProcessedEventCreateInput = {
    eventId: string
    consumerGroup: string
    processedAt?: Date | string
  }

  export type ProcessedEventUncheckedCreateInput = {
    eventId: string
    consumerGroup: string
    processedAt?: Date | string
  }

  export type ProcessedEventUpdateInput = {
    eventId?: StringFieldUpdateOperationsInput | string
    consumerGroup?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProcessedEventUncheckedUpdateInput = {
    eventId?: StringFieldUpdateOperationsInput | string
    consumerGroup?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProcessedEventCreateManyInput = {
    eventId: string
    consumerGroup: string
    processedAt?: Date | string
  }

  export type ProcessedEventUpdateManyMutationInput = {
    eventId?: StringFieldUpdateOperationsInput | string
    consumerGroup?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProcessedEventUncheckedUpdateManyInput = {
    eventId?: StringFieldUpdateOperationsInput | string
    consumerGroup?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobDispatchCreateInput = {
    id?: string
    queueName: string
    jobName: string
    jobId: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.JobDispatchStatus
    attempts?: number
    nextRetryAt?: Date | string | null
    createdAt?: Date | string
    enqueuedAt?: Date | string | null
  }

  export type JobDispatchUncheckedCreateInput = {
    id?: string
    queueName: string
    jobName: string
    jobId: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.JobDispatchStatus
    attempts?: number
    nextRetryAt?: Date | string | null
    createdAt?: Date | string
    enqueuedAt?: Date | string | null
  }

  export type JobDispatchUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    queueName?: StringFieldUpdateOperationsInput | string
    jobName?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumJobDispatchStatusFieldUpdateOperationsInput | $Enums.JobDispatchStatus
    attempts?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    enqueuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobDispatchUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    queueName?: StringFieldUpdateOperationsInput | string
    jobName?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumJobDispatchStatusFieldUpdateOperationsInput | $Enums.JobDispatchStatus
    attempts?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    enqueuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobDispatchCreateManyInput = {
    id?: string
    queueName: string
    jobName: string
    jobId: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.JobDispatchStatus
    attempts?: number
    nextRetryAt?: Date | string | null
    createdAt?: Date | string
    enqueuedAt?: Date | string | null
  }

  export type JobDispatchUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    queueName?: StringFieldUpdateOperationsInput | string
    jobName?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumJobDispatchStatusFieldUpdateOperationsInput | $Enums.JobDispatchStatus
    attempts?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    enqueuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobDispatchUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    queueName?: StringFieldUpdateOperationsInput | string
    jobName?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumJobDispatchStatusFieldUpdateOperationsInput | $Enums.JobDispatchStatus
    attempts?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    enqueuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type ApplicationNullableScalarRelationFilter = {
    is?: ApplicationWhereInput | null
    isNot?: ApplicationWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ApplicantCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    role?: SortOrder
    departmentId?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type ApplicantMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    role?: SortOrder
    departmentId?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type ApplicantMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    role?: SortOrder
    departmentId?: SortOrder
    passwordHash?: SortOrder
    createdAt?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumApplicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusFilter<$PrismaModel> | $Enums.ApplicationStatus
  }

  export type ApplicantScalarRelationFilter = {
    is?: ApplicantWhereInput
    isNot?: ApplicantWhereInput
  }

  export type ApplicationCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    feeWaiverEligible?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    deptPreferences?: SortOrder
    status?: SortOrder
    appliedAt?: SortOrder
  }

  export type ApplicationMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    feeWaiverEligible?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    status?: SortOrder
    appliedAt?: SortOrder
  }

  export type ApplicationMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    feeWaiverEligible?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    status?: SortOrder
    appliedAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumApplicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusFilter<$PrismaModel>
  }

  export type EnumObligationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationType | EnumObligationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationTypeFilter<$PrismaModel> | $Enums.ObligationType
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumObligationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationStatus | EnumObligationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationStatusFilter<$PrismaModel> | $Enums.ObligationStatus
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type PaymentAttemptListRelationFilter = {
    every?: PaymentAttemptWhereInput
    some?: PaymentAttemptWhereInput
    none?: PaymentAttemptWhereInput
  }

  export type RefundRecordNullableScalarRelationFilter = {
    is?: RefundRecordWhereInput | null
    isNot?: RefundRecordWhereInput | null
  }

  export type PaymentAttemptOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FeeObligationApplicantIdObligationTypeReferenceIdCompoundUniqueInput = {
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
  }

  export type FeeObligationCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    obligationType?: SortOrder
    referenceId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    settledAttemptId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FeeObligationAvgOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type FeeObligationMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    obligationType?: SortOrder
    referenceId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    settledAttemptId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FeeObligationMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    obligationType?: SortOrder
    referenceId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    settledAttemptId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FeeObligationSumOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type EnumObligationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationType | EnumObligationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationTypeWithAggregatesFilter<$PrismaModel> | $Enums.ObligationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObligationTypeFilter<$PrismaModel>
    _max?: NestedEnumObligationTypeFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumObligationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationStatus | EnumObligationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ObligationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObligationStatusFilter<$PrismaModel>
    _max?: NestedEnumObligationStatusFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumAttemptStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | EnumAttemptStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttemptStatusFilter<$PrismaModel> | $Enums.AttemptStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type FeeObligationScalarRelationFilter = {
    is?: FeeObligationWhereInput
    isNot?: FeeObligationWhereInput
  }

  export type PaymentAttemptCountOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    idempotencyKey?: SortOrder
    gatewayOrderId?: SortOrder
    gatewayTxnId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    lastQueriedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentAttemptAvgOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type PaymentAttemptMaxOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    idempotencyKey?: SortOrder
    gatewayOrderId?: SortOrder
    gatewayTxnId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    lastQueriedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentAttemptMinOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    idempotencyKey?: SortOrder
    gatewayOrderId?: SortOrder
    gatewayTxnId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    lastQueriedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PaymentAttemptSumOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type EnumAttemptStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | EnumAttemptStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttemptStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttemptStatusFilter<$PrismaModel>
    _max?: NestedEnumAttemptStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumRefundStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | EnumRefundStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRefundStatusFilter<$PrismaModel> | $Enums.RefundStatus
  }

  export type RefundRecordCountOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    attemptId?: SortOrder
    refundIdempotencyKey?: SortOrder
    gatewayRefundId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RefundRecordAvgOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type RefundRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    attemptId?: SortOrder
    refundIdempotencyKey?: SortOrder
    gatewayRefundId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RefundRecordMinOrderByAggregateInput = {
    id?: SortOrder
    obligationId?: SortOrder
    attemptId?: SortOrder
    refundIdempotencyKey?: SortOrder
    gatewayRefundId?: SortOrder
    amountPaise?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RefundRecordSumOrderByAggregateInput = {
    amountPaise?: SortOrder
  }

  export type EnumRefundStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | EnumRefundStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel> | $Enums.RefundStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRefundStatusFilter<$PrismaModel>
    _max?: NestedEnumRefundStatusFilter<$PrismaModel>
  }

  export type PaymentGatewayEventCountOrderByAggregateInput = {
    id?: SortOrder
    attemptId?: SortOrder
    source?: SortOrder
    gatewayTxnId?: SortOrder
    rawStatus?: SortOrder
    payloadJson?: SortOrder
    receivedAt?: SortOrder
  }

  export type PaymentGatewayEventMaxOrderByAggregateInput = {
    id?: SortOrder
    attemptId?: SortOrder
    source?: SortOrder
    gatewayTxnId?: SortOrder
    rawStatus?: SortOrder
    receivedAt?: SortOrder
  }

  export type PaymentGatewayEventMinOrderByAggregateInput = {
    id?: SortOrder
    attemptId?: SortOrder
    source?: SortOrder
    gatewayTxnId?: SortOrder
    rawStatus?: SortOrder
    receivedAt?: SortOrder
  }

  export type EnumClockModeFilter<$PrismaModel = never> = {
    equals?: $Enums.ClockMode | EnumClockModeFieldRefInput<$PrismaModel>
    in?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    not?: NestedEnumClockModeFilter<$PrismaModel> | $Enums.ClockMode
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type SystemClockStateCountOrderByAggregateInput = {
    id?: SortOrder
    mode?: SortOrder
    offsetMs?: SortOrder
    frozenAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemClockStateAvgOrderByAggregateInput = {
    id?: SortOrder
    offsetMs?: SortOrder
  }

  export type SystemClockStateMaxOrderByAggregateInput = {
    id?: SortOrder
    mode?: SortOrder
    offsetMs?: SortOrder
    frozenAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemClockStateMinOrderByAggregateInput = {
    id?: SortOrder
    mode?: SortOrder
    offsetMs?: SortOrder
    frozenAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemClockStateSumOrderByAggregateInput = {
    id?: SortOrder
    offsetMs?: SortOrder
  }

  export type EnumClockModeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClockMode | EnumClockModeFieldRefInput<$PrismaModel>
    in?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    not?: NestedEnumClockModeWithAggregatesFilter<$PrismaModel> | $Enums.ClockMode
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClockModeFilter<$PrismaModel>
    _max?: NestedEnumClockModeFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type EnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }

  export type OutboxEventCountOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    causationId?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type OutboxEventAvgOrderByAggregateInput = {
    schemaVersion?: SortOrder
    aggregateSeq?: SortOrder
  }

  export type OutboxEventMaxOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    causationId?: SortOrder
    status?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type OutboxEventMinOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    causationId?: SortOrder
    status?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type OutboxEventSumOrderByAggregateInput = {
    schemaVersion?: SortOrder
    aggregateSeq?: SortOrder
  }

  export type EnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type ProcessedEventEventIdConsumerGroupCompoundUniqueInput = {
    eventId: string
    consumerGroup: string
  }

  export type ProcessedEventCountOrderByAggregateInput = {
    eventId?: SortOrder
    consumerGroup?: SortOrder
    processedAt?: SortOrder
  }

  export type ProcessedEventMaxOrderByAggregateInput = {
    eventId?: SortOrder
    consumerGroup?: SortOrder
    processedAt?: SortOrder
  }

  export type ProcessedEventMinOrderByAggregateInput = {
    eventId?: SortOrder
    consumerGroup?: SortOrder
    processedAt?: SortOrder
  }

  export type EnumJobDispatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.JobDispatchStatus | EnumJobDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobDispatchStatusFilter<$PrismaModel> | $Enums.JobDispatchStatus
  }

  export type JobDispatchCountOrderByAggregateInput = {
    id?: SortOrder
    queueName?: SortOrder
    jobName?: SortOrder
    jobId?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    nextRetryAt?: SortOrder
    createdAt?: SortOrder
    enqueuedAt?: SortOrder
  }

  export type JobDispatchAvgOrderByAggregateInput = {
    priority?: SortOrder
    attempts?: SortOrder
  }

  export type JobDispatchMaxOrderByAggregateInput = {
    id?: SortOrder
    queueName?: SortOrder
    jobName?: SortOrder
    jobId?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    nextRetryAt?: SortOrder
    createdAt?: SortOrder
    enqueuedAt?: SortOrder
  }

  export type JobDispatchMinOrderByAggregateInput = {
    id?: SortOrder
    queueName?: SortOrder
    jobName?: SortOrder
    jobId?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    nextRetryAt?: SortOrder
    createdAt?: SortOrder
    enqueuedAt?: SortOrder
  }

  export type JobDispatchSumOrderByAggregateInput = {
    priority?: SortOrder
    attempts?: SortOrder
  }

  export type EnumJobDispatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobDispatchStatus | EnumJobDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobDispatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.JobDispatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobDispatchStatusFilter<$PrismaModel>
    _max?: NestedEnumJobDispatchStatusFilter<$PrismaModel>
  }

  export type ApplicationCreateNestedOneWithoutApplicantInput = {
    create?: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutApplicantInput
    connect?: ApplicationWhereUniqueInput
  }

  export type ApplicationUncheckedCreateNestedOneWithoutApplicantInput = {
    create?: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutApplicantInput
    connect?: ApplicationWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type ApplicationUpdateOneWithoutApplicantNestedInput = {
    create?: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutApplicantInput
    upsert?: ApplicationUpsertWithoutApplicantInput
    disconnect?: ApplicationWhereInput | boolean
    delete?: ApplicationWhereInput | boolean
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutApplicantInput, ApplicationUpdateWithoutApplicantInput>, ApplicationUncheckedUpdateWithoutApplicantInput>
  }

  export type ApplicationUncheckedUpdateOneWithoutApplicantNestedInput = {
    create?: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutApplicantInput
    upsert?: ApplicationUpsertWithoutApplicantInput
    disconnect?: ApplicationWhereInput | boolean
    delete?: ApplicationWhereInput | boolean
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutApplicantInput, ApplicationUpdateWithoutApplicantInput>, ApplicationUncheckedUpdateWithoutApplicantInput>
  }

  export type ApplicantCreateNestedOneWithoutApplicationInput = {
    create?: XOR<ApplicantCreateWithoutApplicationInput, ApplicantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: ApplicantCreateOrConnectWithoutApplicationInput
    connect?: ApplicantWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumApplicationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ApplicationStatus
  }

  export type ApplicantUpdateOneRequiredWithoutApplicationNestedInput = {
    create?: XOR<ApplicantCreateWithoutApplicationInput, ApplicantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: ApplicantCreateOrConnectWithoutApplicationInput
    upsert?: ApplicantUpsertWithoutApplicationInput
    connect?: ApplicantWhereUniqueInput
    update?: XOR<XOR<ApplicantUpdateToOneWithWhereWithoutApplicationInput, ApplicantUpdateWithoutApplicationInput>, ApplicantUncheckedUpdateWithoutApplicationInput>
  }

  export type PaymentAttemptCreateNestedManyWithoutObligationInput = {
    create?: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput> | PaymentAttemptCreateWithoutObligationInput[] | PaymentAttemptUncheckedCreateWithoutObligationInput[]
    connectOrCreate?: PaymentAttemptCreateOrConnectWithoutObligationInput | PaymentAttemptCreateOrConnectWithoutObligationInput[]
    createMany?: PaymentAttemptCreateManyObligationInputEnvelope
    connect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
  }

  export type RefundRecordCreateNestedOneWithoutObligationInput = {
    create?: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
    connectOrCreate?: RefundRecordCreateOrConnectWithoutObligationInput
    connect?: RefundRecordWhereUniqueInput
  }

  export type PaymentAttemptUncheckedCreateNestedManyWithoutObligationInput = {
    create?: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput> | PaymentAttemptCreateWithoutObligationInput[] | PaymentAttemptUncheckedCreateWithoutObligationInput[]
    connectOrCreate?: PaymentAttemptCreateOrConnectWithoutObligationInput | PaymentAttemptCreateOrConnectWithoutObligationInput[]
    createMany?: PaymentAttemptCreateManyObligationInputEnvelope
    connect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
  }

  export type RefundRecordUncheckedCreateNestedOneWithoutObligationInput = {
    create?: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
    connectOrCreate?: RefundRecordCreateOrConnectWithoutObligationInput
    connect?: RefundRecordWhereUniqueInput
  }

  export type EnumObligationTypeFieldUpdateOperationsInput = {
    set?: $Enums.ObligationType
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumObligationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ObligationStatus
  }

  export type PaymentAttemptUpdateManyWithoutObligationNestedInput = {
    create?: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput> | PaymentAttemptCreateWithoutObligationInput[] | PaymentAttemptUncheckedCreateWithoutObligationInput[]
    connectOrCreate?: PaymentAttemptCreateOrConnectWithoutObligationInput | PaymentAttemptCreateOrConnectWithoutObligationInput[]
    upsert?: PaymentAttemptUpsertWithWhereUniqueWithoutObligationInput | PaymentAttemptUpsertWithWhereUniqueWithoutObligationInput[]
    createMany?: PaymentAttemptCreateManyObligationInputEnvelope
    set?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    disconnect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    delete?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    connect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    update?: PaymentAttemptUpdateWithWhereUniqueWithoutObligationInput | PaymentAttemptUpdateWithWhereUniqueWithoutObligationInput[]
    updateMany?: PaymentAttemptUpdateManyWithWhereWithoutObligationInput | PaymentAttemptUpdateManyWithWhereWithoutObligationInput[]
    deleteMany?: PaymentAttemptScalarWhereInput | PaymentAttemptScalarWhereInput[]
  }

  export type RefundRecordUpdateOneWithoutObligationNestedInput = {
    create?: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
    connectOrCreate?: RefundRecordCreateOrConnectWithoutObligationInput
    upsert?: RefundRecordUpsertWithoutObligationInput
    disconnect?: RefundRecordWhereInput | boolean
    delete?: RefundRecordWhereInput | boolean
    connect?: RefundRecordWhereUniqueInput
    update?: XOR<XOR<RefundRecordUpdateToOneWithWhereWithoutObligationInput, RefundRecordUpdateWithoutObligationInput>, RefundRecordUncheckedUpdateWithoutObligationInput>
  }

  export type PaymentAttemptUncheckedUpdateManyWithoutObligationNestedInput = {
    create?: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput> | PaymentAttemptCreateWithoutObligationInput[] | PaymentAttemptUncheckedCreateWithoutObligationInput[]
    connectOrCreate?: PaymentAttemptCreateOrConnectWithoutObligationInput | PaymentAttemptCreateOrConnectWithoutObligationInput[]
    upsert?: PaymentAttemptUpsertWithWhereUniqueWithoutObligationInput | PaymentAttemptUpsertWithWhereUniqueWithoutObligationInput[]
    createMany?: PaymentAttemptCreateManyObligationInputEnvelope
    set?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    disconnect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    delete?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    connect?: PaymentAttemptWhereUniqueInput | PaymentAttemptWhereUniqueInput[]
    update?: PaymentAttemptUpdateWithWhereUniqueWithoutObligationInput | PaymentAttemptUpdateWithWhereUniqueWithoutObligationInput[]
    updateMany?: PaymentAttemptUpdateManyWithWhereWithoutObligationInput | PaymentAttemptUpdateManyWithWhereWithoutObligationInput[]
    deleteMany?: PaymentAttemptScalarWhereInput | PaymentAttemptScalarWhereInput[]
  }

  export type RefundRecordUncheckedUpdateOneWithoutObligationNestedInput = {
    create?: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
    connectOrCreate?: RefundRecordCreateOrConnectWithoutObligationInput
    upsert?: RefundRecordUpsertWithoutObligationInput
    disconnect?: RefundRecordWhereInput | boolean
    delete?: RefundRecordWhereInput | boolean
    connect?: RefundRecordWhereUniqueInput
    update?: XOR<XOR<RefundRecordUpdateToOneWithWhereWithoutObligationInput, RefundRecordUpdateWithoutObligationInput>, RefundRecordUncheckedUpdateWithoutObligationInput>
  }

  export type FeeObligationCreateNestedOneWithoutAttemptsInput = {
    create?: XOR<FeeObligationCreateWithoutAttemptsInput, FeeObligationUncheckedCreateWithoutAttemptsInput>
    connectOrCreate?: FeeObligationCreateOrConnectWithoutAttemptsInput
    connect?: FeeObligationWhereUniqueInput
  }

  export type EnumAttemptStatusFieldUpdateOperationsInput = {
    set?: $Enums.AttemptStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type FeeObligationUpdateOneRequiredWithoutAttemptsNestedInput = {
    create?: XOR<FeeObligationCreateWithoutAttemptsInput, FeeObligationUncheckedCreateWithoutAttemptsInput>
    connectOrCreate?: FeeObligationCreateOrConnectWithoutAttemptsInput
    upsert?: FeeObligationUpsertWithoutAttemptsInput
    connect?: FeeObligationWhereUniqueInput
    update?: XOR<XOR<FeeObligationUpdateToOneWithWhereWithoutAttemptsInput, FeeObligationUpdateWithoutAttemptsInput>, FeeObligationUncheckedUpdateWithoutAttemptsInput>
  }

  export type FeeObligationCreateNestedOneWithoutRefundInput = {
    create?: XOR<FeeObligationCreateWithoutRefundInput, FeeObligationUncheckedCreateWithoutRefundInput>
    connectOrCreate?: FeeObligationCreateOrConnectWithoutRefundInput
    connect?: FeeObligationWhereUniqueInput
  }

  export type EnumRefundStatusFieldUpdateOperationsInput = {
    set?: $Enums.RefundStatus
  }

  export type FeeObligationUpdateOneRequiredWithoutRefundNestedInput = {
    create?: XOR<FeeObligationCreateWithoutRefundInput, FeeObligationUncheckedCreateWithoutRefundInput>
    connectOrCreate?: FeeObligationCreateOrConnectWithoutRefundInput
    upsert?: FeeObligationUpsertWithoutRefundInput
    connect?: FeeObligationWhereUniqueInput
    update?: XOR<XOR<FeeObligationUpdateToOneWithWhereWithoutRefundInput, FeeObligationUpdateWithoutRefundInput>, FeeObligationUncheckedUpdateWithoutRefundInput>
  }

  export type EnumClockModeFieldUpdateOperationsInput = {
    set?: $Enums.ClockMode
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type EnumOutboxStatusFieldUpdateOperationsInput = {
    set?: $Enums.OutboxStatus
  }

  export type EnumJobDispatchStatusFieldUpdateOperationsInput = {
    set?: $Enums.JobDispatchStatus
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumApplicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusFilter<$PrismaModel> | $Enums.ApplicationStatus
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusFilter<$PrismaModel>
  }

  export type NestedEnumObligationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationType | EnumObligationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationTypeFilter<$PrismaModel> | $Enums.ObligationType
  }

  export type NestedEnumObligationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationStatus | EnumObligationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationStatusFilter<$PrismaModel> | $Enums.ObligationStatus
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumObligationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationType | EnumObligationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationType[] | ListEnumObligationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationTypeWithAggregatesFilter<$PrismaModel> | $Enums.ObligationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObligationTypeFilter<$PrismaModel>
    _max?: NestedEnumObligationTypeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumObligationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObligationStatus | EnumObligationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObligationStatus[] | ListEnumObligationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObligationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ObligationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObligationStatusFilter<$PrismaModel>
    _max?: NestedEnumObligationStatusFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumAttemptStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | EnumAttemptStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttemptStatusFilter<$PrismaModel> | $Enums.AttemptStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | EnumAttemptStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttemptStatus[] | ListEnumAttemptStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttemptStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttemptStatusFilter<$PrismaModel>
    _max?: NestedEnumAttemptStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumRefundStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | EnumRefundStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRefundStatusFilter<$PrismaModel> | $Enums.RefundStatus
  }

  export type NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | EnumRefundStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RefundStatus[] | ListEnumRefundStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel> | $Enums.RefundStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRefundStatusFilter<$PrismaModel>
    _max?: NestedEnumRefundStatusFilter<$PrismaModel>
  }

  export type NestedEnumClockModeFilter<$PrismaModel = never> = {
    equals?: $Enums.ClockMode | EnumClockModeFieldRefInput<$PrismaModel>
    in?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    not?: NestedEnumClockModeFilter<$PrismaModel> | $Enums.ClockMode
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedEnumClockModeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClockMode | EnumClockModeFieldRefInput<$PrismaModel>
    in?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClockMode[] | ListEnumClockModeFieldRefInput<$PrismaModel>
    not?: NestedEnumClockModeWithAggregatesFilter<$PrismaModel> | $Enums.ClockMode
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClockModeFilter<$PrismaModel>
    _max?: NestedEnumClockModeFilter<$PrismaModel>
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedEnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }

  export type NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type NestedEnumJobDispatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.JobDispatchStatus | EnumJobDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobDispatchStatusFilter<$PrismaModel> | $Enums.JobDispatchStatus
  }

  export type NestedEnumJobDispatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobDispatchStatus | EnumJobDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobDispatchStatus[] | ListEnumJobDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobDispatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.JobDispatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobDispatchStatusFilter<$PrismaModel>
    _max?: NestedEnumJobDispatchStatusFilter<$PrismaModel>
  }

  export type ApplicationCreateWithoutApplicantInput = {
    id?: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ApplicationStatus
    appliedAt?: Date | string
  }

  export type ApplicationUncheckedCreateWithoutApplicantInput = {
    id?: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    feeWaiverEligible?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ApplicationStatus
    appliedAt?: Date | string
  }

  export type ApplicationCreateOrConnectWithoutApplicantInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
  }

  export type ApplicationUpsertWithoutApplicantInput = {
    update: XOR<ApplicationUpdateWithoutApplicantInput, ApplicationUncheckedUpdateWithoutApplicantInput>
    create: XOR<ApplicationCreateWithoutApplicantInput, ApplicationUncheckedCreateWithoutApplicantInput>
    where?: ApplicationWhereInput
  }

  export type ApplicationUpdateToOneWithWhereWithoutApplicantInput = {
    where?: ApplicationWhereInput
    data: XOR<ApplicationUpdateWithoutApplicantInput, ApplicationUncheckedUpdateWithoutApplicantInput>
  }

  export type ApplicationUpdateWithoutApplicantInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationUncheckedUpdateWithoutApplicantInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    feeWaiverEligible?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    deptPreferences?: JsonNullValueInput | InputJsonValue
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantCreateWithoutApplicationInput = {
    id?: string
    email: string
    phone: string
    fullName: string
    dob: Date | string
    role?: $Enums.UserRole
    departmentId?: string | null
    passwordHash: string
    createdAt?: Date | string
  }

  export type ApplicantUncheckedCreateWithoutApplicationInput = {
    id?: string
    email: string
    phone: string
    fullName: string
    dob: Date | string
    role?: $Enums.UserRole
    departmentId?: string | null
    passwordHash: string
    createdAt?: Date | string
  }

  export type ApplicantCreateOrConnectWithoutApplicationInput = {
    where: ApplicantWhereUniqueInput
    create: XOR<ApplicantCreateWithoutApplicationInput, ApplicantUncheckedCreateWithoutApplicationInput>
  }

  export type ApplicantUpsertWithoutApplicationInput = {
    update: XOR<ApplicantUpdateWithoutApplicationInput, ApplicantUncheckedUpdateWithoutApplicationInput>
    create: XOR<ApplicantCreateWithoutApplicationInput, ApplicantUncheckedCreateWithoutApplicationInput>
    where?: ApplicantWhereInput
  }

  export type ApplicantUpdateToOneWithWhereWithoutApplicationInput = {
    where?: ApplicantWhereInput
    data: XOR<ApplicantUpdateWithoutApplicationInput, ApplicantUncheckedUpdateWithoutApplicationInput>
  }

  export type ApplicantUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantUncheckedUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    departmentId?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptCreateWithoutObligationInput = {
    id?: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentAttemptUncheckedCreateWithoutObligationInput = {
    id?: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentAttemptCreateOrConnectWithoutObligationInput = {
    where: PaymentAttemptWhereUniqueInput
    create: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput>
  }

  export type PaymentAttemptCreateManyObligationInputEnvelope = {
    data: PaymentAttemptCreateManyObligationInput | PaymentAttemptCreateManyObligationInput[]
    skipDuplicates?: boolean
  }

  export type RefundRecordCreateWithoutObligationInput = {
    id?: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId?: string | null
    amountPaise: number
    status?: $Enums.RefundStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RefundRecordUncheckedCreateWithoutObligationInput = {
    id?: string
    attemptId: string
    refundIdempotencyKey: string
    gatewayRefundId?: string | null
    amountPaise: number
    status?: $Enums.RefundStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RefundRecordCreateOrConnectWithoutObligationInput = {
    where: RefundRecordWhereUniqueInput
    create: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
  }

  export type PaymentAttemptUpsertWithWhereUniqueWithoutObligationInput = {
    where: PaymentAttemptWhereUniqueInput
    update: XOR<PaymentAttemptUpdateWithoutObligationInput, PaymentAttemptUncheckedUpdateWithoutObligationInput>
    create: XOR<PaymentAttemptCreateWithoutObligationInput, PaymentAttemptUncheckedCreateWithoutObligationInput>
  }

  export type PaymentAttemptUpdateWithWhereUniqueWithoutObligationInput = {
    where: PaymentAttemptWhereUniqueInput
    data: XOR<PaymentAttemptUpdateWithoutObligationInput, PaymentAttemptUncheckedUpdateWithoutObligationInput>
  }

  export type PaymentAttemptUpdateManyWithWhereWithoutObligationInput = {
    where: PaymentAttemptScalarWhereInput
    data: XOR<PaymentAttemptUpdateManyMutationInput, PaymentAttemptUncheckedUpdateManyWithoutObligationInput>
  }

  export type PaymentAttemptScalarWhereInput = {
    AND?: PaymentAttemptScalarWhereInput | PaymentAttemptScalarWhereInput[]
    OR?: PaymentAttemptScalarWhereInput[]
    NOT?: PaymentAttemptScalarWhereInput | PaymentAttemptScalarWhereInput[]
    id?: UuidFilter<"PaymentAttempt"> | string
    obligationId?: UuidFilter<"PaymentAttempt"> | string
    idempotencyKey?: StringFilter<"PaymentAttempt"> | string
    gatewayOrderId?: StringNullableFilter<"PaymentAttempt"> | string | null
    gatewayTxnId?: StringNullableFilter<"PaymentAttempt"> | string | null
    amountPaise?: IntFilter<"PaymentAttempt"> | number
    status?: EnumAttemptStatusFilter<"PaymentAttempt"> | $Enums.AttemptStatus
    lastQueriedAt?: DateTimeNullableFilter<"PaymentAttempt"> | Date | string | null
    createdAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
    updatedAt?: DateTimeFilter<"PaymentAttempt"> | Date | string
  }

  export type RefundRecordUpsertWithoutObligationInput = {
    update: XOR<RefundRecordUpdateWithoutObligationInput, RefundRecordUncheckedUpdateWithoutObligationInput>
    create: XOR<RefundRecordCreateWithoutObligationInput, RefundRecordUncheckedCreateWithoutObligationInput>
    where?: RefundRecordWhereInput
  }

  export type RefundRecordUpdateToOneWithWhereWithoutObligationInput = {
    where?: RefundRecordWhereInput
    data: XOR<RefundRecordUpdateWithoutObligationInput, RefundRecordUncheckedUpdateWithoutObligationInput>
  }

  export type RefundRecordUpdateWithoutObligationInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefundRecordUncheckedUpdateWithoutObligationInput = {
    id?: StringFieldUpdateOperationsInput | string
    attemptId?: StringFieldUpdateOperationsInput | string
    refundIdempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FeeObligationCreateWithoutAttemptsInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    refund?: RefundRecordCreateNestedOneWithoutObligationInput
  }

  export type FeeObligationUncheckedCreateWithoutAttemptsInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    refund?: RefundRecordUncheckedCreateNestedOneWithoutObligationInput
  }

  export type FeeObligationCreateOrConnectWithoutAttemptsInput = {
    where: FeeObligationWhereUniqueInput
    create: XOR<FeeObligationCreateWithoutAttemptsInput, FeeObligationUncheckedCreateWithoutAttemptsInput>
  }

  export type FeeObligationUpsertWithoutAttemptsInput = {
    update: XOR<FeeObligationUpdateWithoutAttemptsInput, FeeObligationUncheckedUpdateWithoutAttemptsInput>
    create: XOR<FeeObligationCreateWithoutAttemptsInput, FeeObligationUncheckedCreateWithoutAttemptsInput>
    where?: FeeObligationWhereInput
  }

  export type FeeObligationUpdateToOneWithWhereWithoutAttemptsInput = {
    where?: FeeObligationWhereInput
    data: XOR<FeeObligationUpdateWithoutAttemptsInput, FeeObligationUncheckedUpdateWithoutAttemptsInput>
  }

  export type FeeObligationUpdateWithoutAttemptsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refund?: RefundRecordUpdateOneWithoutObligationNestedInput
  }

  export type FeeObligationUncheckedUpdateWithoutAttemptsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refund?: RefundRecordUncheckedUpdateOneWithoutObligationNestedInput
  }

  export type FeeObligationCreateWithoutRefundInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    attempts?: PaymentAttemptCreateNestedManyWithoutObligationInput
  }

  export type FeeObligationUncheckedCreateWithoutRefundInput = {
    id?: string
    applicantId: string
    obligationType: $Enums.ObligationType
    referenceId: string
    amountPaise: number
    status?: $Enums.ObligationStatus
    settledAttemptId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    attempts?: PaymentAttemptUncheckedCreateNestedManyWithoutObligationInput
  }

  export type FeeObligationCreateOrConnectWithoutRefundInput = {
    where: FeeObligationWhereUniqueInput
    create: XOR<FeeObligationCreateWithoutRefundInput, FeeObligationUncheckedCreateWithoutRefundInput>
  }

  export type FeeObligationUpsertWithoutRefundInput = {
    update: XOR<FeeObligationUpdateWithoutRefundInput, FeeObligationUncheckedUpdateWithoutRefundInput>
    create: XOR<FeeObligationCreateWithoutRefundInput, FeeObligationUncheckedCreateWithoutRefundInput>
    where?: FeeObligationWhereInput
  }

  export type FeeObligationUpdateToOneWithWhereWithoutRefundInput = {
    where?: FeeObligationWhereInput
    data: XOR<FeeObligationUpdateWithoutRefundInput, FeeObligationUncheckedUpdateWithoutRefundInput>
  }

  export type FeeObligationUpdateWithoutRefundInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attempts?: PaymentAttemptUpdateManyWithoutObligationNestedInput
  }

  export type FeeObligationUncheckedUpdateWithoutRefundInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    obligationType?: EnumObligationTypeFieldUpdateOperationsInput | $Enums.ObligationType
    referenceId?: StringFieldUpdateOperationsInput | string
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumObligationStatusFieldUpdateOperationsInput | $Enums.ObligationStatus
    settledAttemptId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attempts?: PaymentAttemptUncheckedUpdateManyWithoutObligationNestedInput
  }

  export type PaymentAttemptCreateManyObligationInput = {
    id?: string
    idempotencyKey: string
    gatewayOrderId?: string | null
    gatewayTxnId?: string | null
    amountPaise: number
    status?: $Enums.AttemptStatus
    lastQueriedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentAttemptUpdateWithoutObligationInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptUncheckedUpdateWithoutObligationInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentAttemptUncheckedUpdateManyWithoutObligationInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    gatewayOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    amountPaise?: IntFieldUpdateOperationsInput | number
    status?: EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus
    lastQueriedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}