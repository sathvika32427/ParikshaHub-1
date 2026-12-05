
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
 * Model ApplicantAllocationInput
 * 
 */
export type ApplicantAllocationInput = $Result.DefaultSelection<Prisma.$ApplicantAllocationInputPayload>
/**
 * Model Centre
 * 
 */
export type Centre = $Result.DefaultSelection<Prisma.$CentrePayload>
/**
 * Model CentreShift
 * 
 */
export type CentreShift = $Result.DefaultSelection<Prisma.$CentreShiftPayload>
/**
 * Model AllocationRun
 * 
 */
export type AllocationRun = $Result.DefaultSelection<Prisma.$AllocationRunPayload>
/**
 * Model SeatAssignment
 * 
 */
export type SeatAssignment = $Result.DefaultSelection<Prisma.$SeatAssignmentPayload>
/**
 * Model UnplacedAllocation
 * 
 */
export type UnplacedAllocation = $Result.DefaultSelection<Prisma.$UnplacedAllocationPayload>
/**
 * Model AdmitCard
 * 
 */
export type AdmitCard = $Result.DefaultSelection<Prisma.$AdmitCardPayload>
/**
 * Model AdmitCardVersion
 * 
 */
export type AdmitCardVersion = $Result.DefaultSelection<Prisma.$AdmitCardVersionPayload>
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
  export const CentreStatus: {
  OPEN: 'OPEN',
  CANCELLED: 'CANCELLED'
};

export type CentreStatus = (typeof CentreStatus)[keyof typeof CentreStatus]


export const AllocationRunType: {
  BULK: 'BULK',
  CANCELLATION_REALLOC: 'CANCELLATION_REALLOC'
};

export type AllocationRunType = (typeof AllocationRunType)[keyof typeof AllocationRunType]


export const AllocationRunStatus: {
  RUNNING: 'RUNNING',
  COMPLETED: 'COMPLETED',
  NO_OP_IDENTICAL: 'NO_OP_IDENTICAL',
  FAILED: 'FAILED'
};

export type AllocationRunStatus = (typeof AllocationRunStatus)[keyof typeof AllocationRunStatus]


export const SeatAssignmentStatus: {
  ACTIVE: 'ACTIVE',
  SUPERSEDED: 'SUPERSEDED',
  CANCELLED: 'CANCELLED'
};

export type SeatAssignmentStatus = (typeof SeatAssignmentStatus)[keyof typeof SeatAssignmentStatus]


export const AdmitCardStatus: {
  PENDING: 'PENDING',
  READY: 'READY',
  REVOKED: 'REVOKED'
};

export type AdmitCardStatus = (typeof AdmitCardStatus)[keyof typeof AdmitCardStatus]


export const AdmitCardVersionStatus: {
  GENERATING: 'GENERATING',
  ACTIVE: 'ACTIVE',
  SUPERSEDED: 'SUPERSEDED',
  REVOKED: 'REVOKED'
};

export type AdmitCardVersionStatus = (typeof AdmitCardVersionStatus)[keyof typeof AdmitCardVersionStatus]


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

export type CentreStatus = $Enums.CentreStatus

export const CentreStatus: typeof $Enums.CentreStatus

export type AllocationRunType = $Enums.AllocationRunType

export const AllocationRunType: typeof $Enums.AllocationRunType

export type AllocationRunStatus = $Enums.AllocationRunStatus

export const AllocationRunStatus: typeof $Enums.AllocationRunStatus

export type SeatAssignmentStatus = $Enums.SeatAssignmentStatus

export const SeatAssignmentStatus: typeof $Enums.SeatAssignmentStatus

export type AdmitCardStatus = $Enums.AdmitCardStatus

export const AdmitCardStatus: typeof $Enums.AdmitCardStatus

export type AdmitCardVersionStatus = $Enums.AdmitCardVersionStatus

export const AdmitCardVersionStatus: typeof $Enums.AdmitCardVersionStatus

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
 * // Fetch zero or more ApplicantAllocationInputs
 * const applicantAllocationInputs = await prisma.applicantAllocationInput.findMany()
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
   * // Fetch zero or more ApplicantAllocationInputs
   * const applicantAllocationInputs = await prisma.applicantAllocationInput.findMany()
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
   * `prisma.applicantAllocationInput`: Exposes CRUD operations for the **ApplicantAllocationInput** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ApplicantAllocationInputs
    * const applicantAllocationInputs = await prisma.applicantAllocationInput.findMany()
    * ```
    */
  get applicantAllocationInput(): Prisma.ApplicantAllocationInputDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.centre`: Exposes CRUD operations for the **Centre** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Centres
    * const centres = await prisma.centre.findMany()
    * ```
    */
  get centre(): Prisma.CentreDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.centreShift`: Exposes CRUD operations for the **CentreShift** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CentreShifts
    * const centreShifts = await prisma.centreShift.findMany()
    * ```
    */
  get centreShift(): Prisma.CentreShiftDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.allocationRun`: Exposes CRUD operations for the **AllocationRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AllocationRuns
    * const allocationRuns = await prisma.allocationRun.findMany()
    * ```
    */
  get allocationRun(): Prisma.AllocationRunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.seatAssignment`: Exposes CRUD operations for the **SeatAssignment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SeatAssignments
    * const seatAssignments = await prisma.seatAssignment.findMany()
    * ```
    */
  get seatAssignment(): Prisma.SeatAssignmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.unplacedAllocation`: Exposes CRUD operations for the **UnplacedAllocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UnplacedAllocations
    * const unplacedAllocations = await prisma.unplacedAllocation.findMany()
    * ```
    */
  get unplacedAllocation(): Prisma.UnplacedAllocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admitCard`: Exposes CRUD operations for the **AdmitCard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdmitCards
    * const admitCards = await prisma.admitCard.findMany()
    * ```
    */
  get admitCard(): Prisma.AdmitCardDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admitCardVersion`: Exposes CRUD operations for the **AdmitCardVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdmitCardVersions
    * const admitCardVersions = await prisma.admitCardVersion.findMany()
    * ```
    */
  get admitCardVersion(): Prisma.AdmitCardVersionDelegate<ExtArgs, ClientOptions>;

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
    ApplicantAllocationInput: 'ApplicantAllocationInput',
    Centre: 'Centre',
    CentreShift: 'CentreShift',
    AllocationRun: 'AllocationRun',
    SeatAssignment: 'SeatAssignment',
    UnplacedAllocation: 'UnplacedAllocation',
    AdmitCard: 'AdmitCard',
    AdmitCardVersion: 'AdmitCardVersion',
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
      modelProps: "applicantAllocationInput" | "centre" | "centreShift" | "allocationRun" | "seatAssignment" | "unplacedAllocation" | "admitCard" | "admitCardVersion" | "outboxEvent" | "processedEvent" | "jobDispatch"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ApplicantAllocationInput: {
        payload: Prisma.$ApplicantAllocationInputPayload<ExtArgs>
        fields: Prisma.ApplicantAllocationInputFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicantAllocationInputFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicantAllocationInputFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          findFirst: {
            args: Prisma.ApplicantAllocationInputFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicantAllocationInputFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          findMany: {
            args: Prisma.ApplicantAllocationInputFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>[]
          }
          create: {
            args: Prisma.ApplicantAllocationInputCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          createMany: {
            args: Prisma.ApplicantAllocationInputCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicantAllocationInputCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>[]
          }
          delete: {
            args: Prisma.ApplicantAllocationInputDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          update: {
            args: Prisma.ApplicantAllocationInputUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          deleteMany: {
            args: Prisma.ApplicantAllocationInputDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicantAllocationInputUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApplicantAllocationInputUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>[]
          }
          upsert: {
            args: Prisma.ApplicantAllocationInputUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicantAllocationInputPayload>
          }
          aggregate: {
            args: Prisma.ApplicantAllocationInputAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplicantAllocationInput>
          }
          groupBy: {
            args: Prisma.ApplicantAllocationInputGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicantAllocationInputGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicantAllocationInputCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicantAllocationInputCountAggregateOutputType> | number
          }
        }
      }
      Centre: {
        payload: Prisma.$CentrePayload<ExtArgs>
        fields: Prisma.CentreFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CentreFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CentreFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          findFirst: {
            args: Prisma.CentreFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CentreFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          findMany: {
            args: Prisma.CentreFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>[]
          }
          create: {
            args: Prisma.CentreCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          createMany: {
            args: Prisma.CentreCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CentreCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>[]
          }
          delete: {
            args: Prisma.CentreDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          update: {
            args: Prisma.CentreUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          deleteMany: {
            args: Prisma.CentreDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CentreUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CentreUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>[]
          }
          upsert: {
            args: Prisma.CentreUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrePayload>
          }
          aggregate: {
            args: Prisma.CentreAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCentre>
          }
          groupBy: {
            args: Prisma.CentreGroupByArgs<ExtArgs>
            result: $Utils.Optional<CentreGroupByOutputType>[]
          }
          count: {
            args: Prisma.CentreCountArgs<ExtArgs>
            result: $Utils.Optional<CentreCountAggregateOutputType> | number
          }
        }
      }
      CentreShift: {
        payload: Prisma.$CentreShiftPayload<ExtArgs>
        fields: Prisma.CentreShiftFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CentreShiftFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CentreShiftFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          findFirst: {
            args: Prisma.CentreShiftFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CentreShiftFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          findMany: {
            args: Prisma.CentreShiftFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>[]
          }
          create: {
            args: Prisma.CentreShiftCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          createMany: {
            args: Prisma.CentreShiftCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CentreShiftCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>[]
          }
          delete: {
            args: Prisma.CentreShiftDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          update: {
            args: Prisma.CentreShiftUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          deleteMany: {
            args: Prisma.CentreShiftDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CentreShiftUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CentreShiftUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>[]
          }
          upsert: {
            args: Prisma.CentreShiftUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentreShiftPayload>
          }
          aggregate: {
            args: Prisma.CentreShiftAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCentreShift>
          }
          groupBy: {
            args: Prisma.CentreShiftGroupByArgs<ExtArgs>
            result: $Utils.Optional<CentreShiftGroupByOutputType>[]
          }
          count: {
            args: Prisma.CentreShiftCountArgs<ExtArgs>
            result: $Utils.Optional<CentreShiftCountAggregateOutputType> | number
          }
        }
      }
      AllocationRun: {
        payload: Prisma.$AllocationRunPayload<ExtArgs>
        fields: Prisma.AllocationRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AllocationRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AllocationRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          findFirst: {
            args: Prisma.AllocationRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AllocationRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          findMany: {
            args: Prisma.AllocationRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>[]
          }
          create: {
            args: Prisma.AllocationRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          createMany: {
            args: Prisma.AllocationRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AllocationRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>[]
          }
          delete: {
            args: Prisma.AllocationRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          update: {
            args: Prisma.AllocationRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          deleteMany: {
            args: Prisma.AllocationRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AllocationRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AllocationRunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>[]
          }
          upsert: {
            args: Prisma.AllocationRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationRunPayload>
          }
          aggregate: {
            args: Prisma.AllocationRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAllocationRun>
          }
          groupBy: {
            args: Prisma.AllocationRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<AllocationRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.AllocationRunCountArgs<ExtArgs>
            result: $Utils.Optional<AllocationRunCountAggregateOutputType> | number
          }
        }
      }
      SeatAssignment: {
        payload: Prisma.$SeatAssignmentPayload<ExtArgs>
        fields: Prisma.SeatAssignmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SeatAssignmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SeatAssignmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          findFirst: {
            args: Prisma.SeatAssignmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SeatAssignmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          findMany: {
            args: Prisma.SeatAssignmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>[]
          }
          create: {
            args: Prisma.SeatAssignmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          createMany: {
            args: Prisma.SeatAssignmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SeatAssignmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>[]
          }
          delete: {
            args: Prisma.SeatAssignmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          update: {
            args: Prisma.SeatAssignmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          deleteMany: {
            args: Prisma.SeatAssignmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SeatAssignmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SeatAssignmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>[]
          }
          upsert: {
            args: Prisma.SeatAssignmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAssignmentPayload>
          }
          aggregate: {
            args: Prisma.SeatAssignmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSeatAssignment>
          }
          groupBy: {
            args: Prisma.SeatAssignmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<SeatAssignmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.SeatAssignmentCountArgs<ExtArgs>
            result: $Utils.Optional<SeatAssignmentCountAggregateOutputType> | number
          }
        }
      }
      UnplacedAllocation: {
        payload: Prisma.$UnplacedAllocationPayload<ExtArgs>
        fields: Prisma.UnplacedAllocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UnplacedAllocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UnplacedAllocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          findFirst: {
            args: Prisma.UnplacedAllocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UnplacedAllocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          findMany: {
            args: Prisma.UnplacedAllocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>[]
          }
          create: {
            args: Prisma.UnplacedAllocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          createMany: {
            args: Prisma.UnplacedAllocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UnplacedAllocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>[]
          }
          delete: {
            args: Prisma.UnplacedAllocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          update: {
            args: Prisma.UnplacedAllocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          deleteMany: {
            args: Prisma.UnplacedAllocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UnplacedAllocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UnplacedAllocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>[]
          }
          upsert: {
            args: Prisma.UnplacedAllocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UnplacedAllocationPayload>
          }
          aggregate: {
            args: Prisma.UnplacedAllocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUnplacedAllocation>
          }
          groupBy: {
            args: Prisma.UnplacedAllocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<UnplacedAllocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.UnplacedAllocationCountArgs<ExtArgs>
            result: $Utils.Optional<UnplacedAllocationCountAggregateOutputType> | number
          }
        }
      }
      AdmitCard: {
        payload: Prisma.$AdmitCardPayload<ExtArgs>
        fields: Prisma.AdmitCardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdmitCardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdmitCardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          findFirst: {
            args: Prisma.AdmitCardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdmitCardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          findMany: {
            args: Prisma.AdmitCardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          create: {
            args: Prisma.AdmitCardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          createMany: {
            args: Prisma.AdmitCardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdmitCardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          delete: {
            args: Prisma.AdmitCardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          update: {
            args: Prisma.AdmitCardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          deleteMany: {
            args: Prisma.AdmitCardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdmitCardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdmitCardUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          upsert: {
            args: Prisma.AdmitCardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          aggregate: {
            args: Prisma.AdmitCardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmitCard>
          }
          groupBy: {
            args: Prisma.AdmitCardGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdmitCardCountArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardCountAggregateOutputType> | number
          }
        }
      }
      AdmitCardVersion: {
        payload: Prisma.$AdmitCardVersionPayload<ExtArgs>
        fields: Prisma.AdmitCardVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdmitCardVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdmitCardVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          findFirst: {
            args: Prisma.AdmitCardVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdmitCardVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          findMany: {
            args: Prisma.AdmitCardVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>[]
          }
          create: {
            args: Prisma.AdmitCardVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          createMany: {
            args: Prisma.AdmitCardVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdmitCardVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>[]
          }
          delete: {
            args: Prisma.AdmitCardVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          update: {
            args: Prisma.AdmitCardVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          deleteMany: {
            args: Prisma.AdmitCardVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdmitCardVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdmitCardVersionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>[]
          }
          upsert: {
            args: Prisma.AdmitCardVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardVersionPayload>
          }
          aggregate: {
            args: Prisma.AdmitCardVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmitCardVersion>
          }
          groupBy: {
            args: Prisma.AdmitCardVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdmitCardVersionCountArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardVersionCountAggregateOutputType> | number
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
    applicantAllocationInput?: ApplicantAllocationInputOmit
    centre?: CentreOmit
    centreShift?: CentreShiftOmit
    allocationRun?: AllocationRunOmit
    seatAssignment?: SeatAssignmentOmit
    unplacedAllocation?: UnplacedAllocationOmit
    admitCard?: AdmitCardOmit
    admitCardVersion?: AdmitCardVersionOmit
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
   * Count Type CentreCountOutputType
   */

  export type CentreCountOutputType = {
    shifts: number
  }

  export type CentreCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shifts?: boolean | CentreCountOutputTypeCountShiftsArgs
  }

  // Custom InputTypes
  /**
   * CentreCountOutputType without action
   */
  export type CentreCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreCountOutputType
     */
    select?: CentreCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CentreCountOutputType without action
   */
  export type CentreCountOutputTypeCountShiftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CentreShiftWhereInput
  }


  /**
   * Count Type CentreShiftCountOutputType
   */

  export type CentreShiftCountOutputType = {
    assignments: number
  }

  export type CentreShiftCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignments?: boolean | CentreShiftCountOutputTypeCountAssignmentsArgs
  }

  // Custom InputTypes
  /**
   * CentreShiftCountOutputType without action
   */
  export type CentreShiftCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShiftCountOutputType
     */
    select?: CentreShiftCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CentreShiftCountOutputType without action
   */
  export type CentreShiftCountOutputTypeCountAssignmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeatAssignmentWhereInput
  }


  /**
   * Count Type AdmitCardCountOutputType
   */

  export type AdmitCardCountOutputType = {
    versions: number
  }

  export type AdmitCardCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    versions?: boolean | AdmitCardCountOutputTypeCountVersionsArgs
  }

  // Custom InputTypes
  /**
   * AdmitCardCountOutputType without action
   */
  export type AdmitCardCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardCountOutputType
     */
    select?: AdmitCardCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AdmitCardCountOutputType without action
   */
  export type AdmitCardCountOutputTypeCountVersionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdmitCardVersionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ApplicantAllocationInput
   */

  export type AggregateApplicantAllocationInput = {
    _count: ApplicantAllocationInputCountAggregateOutputType | null
    _min: ApplicantAllocationInputMinAggregateOutputType | null
    _max: ApplicantAllocationInputMaxAggregateOutputType | null
  }

  export type ApplicantAllocationInputMinAggregateOutputType = {
    applicantId: string | null
    examCycle: string | null
    prefDistrict1: string | null
    prefDistrict2: string | null
    prefDistrict3: string | null
    needsGroundFloor: boolean | null
    needsScribe: boolean | null
    photoObjectKey: string | null
    photoSha256: string | null
    eligibleForAllocation: boolean | null
    appliedAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicantAllocationInputMaxAggregateOutputType = {
    applicantId: string | null
    examCycle: string | null
    prefDistrict1: string | null
    prefDistrict2: string | null
    prefDistrict3: string | null
    needsGroundFloor: boolean | null
    needsScribe: boolean | null
    photoObjectKey: string | null
    photoSha256: string | null
    eligibleForAllocation: boolean | null
    appliedAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicantAllocationInputCountAggregateOutputType = {
    applicantId: number
    examCycle: number
    prefDistrict1: number
    prefDistrict2: number
    prefDistrict3: number
    needsGroundFloor: number
    needsScribe: number
    photoObjectKey: number
    photoSha256: number
    eligibleForAllocation: number
    appliedAt: number
    updatedAt: number
    _all: number
  }


  export type ApplicantAllocationInputMinAggregateInputType = {
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    photoObjectKey?: true
    photoSha256?: true
    eligibleForAllocation?: true
    appliedAt?: true
    updatedAt?: true
  }

  export type ApplicantAllocationInputMaxAggregateInputType = {
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    photoObjectKey?: true
    photoSha256?: true
    eligibleForAllocation?: true
    appliedAt?: true
    updatedAt?: true
  }

  export type ApplicantAllocationInputCountAggregateInputType = {
    applicantId?: true
    examCycle?: true
    prefDistrict1?: true
    prefDistrict2?: true
    prefDistrict3?: true
    needsGroundFloor?: true
    needsScribe?: true
    photoObjectKey?: true
    photoSha256?: true
    eligibleForAllocation?: true
    appliedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ApplicantAllocationInputAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApplicantAllocationInput to aggregate.
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicantAllocationInputs to fetch.
     */
    orderBy?: ApplicantAllocationInputOrderByWithRelationInput | ApplicantAllocationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicantAllocationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicantAllocationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicantAllocationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ApplicantAllocationInputs
    **/
    _count?: true | ApplicantAllocationInputCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicantAllocationInputMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicantAllocationInputMaxAggregateInputType
  }

  export type GetApplicantAllocationInputAggregateType<T extends ApplicantAllocationInputAggregateArgs> = {
        [P in keyof T & keyof AggregateApplicantAllocationInput]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplicantAllocationInput[P]>
      : GetScalarType<T[P], AggregateApplicantAllocationInput[P]>
  }




  export type ApplicantAllocationInputGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicantAllocationInputWhereInput
    orderBy?: ApplicantAllocationInputOrderByWithAggregationInput | ApplicantAllocationInputOrderByWithAggregationInput[]
    by: ApplicantAllocationInputScalarFieldEnum[] | ApplicantAllocationInputScalarFieldEnum
    having?: ApplicantAllocationInputScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicantAllocationInputCountAggregateInputType | true
    _min?: ApplicantAllocationInputMinAggregateInputType
    _max?: ApplicantAllocationInputMaxAggregateInputType
  }

  export type ApplicantAllocationInputGroupByOutputType = {
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor: boolean
    needsScribe: boolean
    photoObjectKey: string | null
    photoSha256: string | null
    eligibleForAllocation: boolean
    appliedAt: Date
    updatedAt: Date
    _count: ApplicantAllocationInputCountAggregateOutputType | null
    _min: ApplicantAllocationInputMinAggregateOutputType | null
    _max: ApplicantAllocationInputMaxAggregateOutputType | null
  }

  type GetApplicantAllocationInputGroupByPayload<T extends ApplicantAllocationInputGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicantAllocationInputGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicantAllocationInputGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicantAllocationInputGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicantAllocationInputGroupByOutputType[P]>
        }
      >
    >


  export type ApplicantAllocationInputSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    eligibleForAllocation?: boolean
    appliedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["applicantAllocationInput"]>

  export type ApplicantAllocationInputSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    eligibleForAllocation?: boolean
    appliedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["applicantAllocationInput"]>

  export type ApplicantAllocationInputSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    eligibleForAllocation?: boolean
    appliedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["applicantAllocationInput"]>

  export type ApplicantAllocationInputSelectScalar = {
    applicantId?: boolean
    examCycle?: boolean
    prefDistrict1?: boolean
    prefDistrict2?: boolean
    prefDistrict3?: boolean
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: boolean
    photoSha256?: boolean
    eligibleForAllocation?: boolean
    appliedAt?: boolean
    updatedAt?: boolean
  }

  export type ApplicantAllocationInputOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"applicantId" | "examCycle" | "prefDistrict1" | "prefDistrict2" | "prefDistrict3" | "needsGroundFloor" | "needsScribe" | "photoObjectKey" | "photoSha256" | "eligibleForAllocation" | "appliedAt" | "updatedAt", ExtArgs["result"]["applicantAllocationInput"]>

  export type $ApplicantAllocationInputPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ApplicantAllocationInput"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      applicantId: string
      examCycle: string
      prefDistrict1: string
      prefDistrict2: string
      prefDistrict3: string
      needsGroundFloor: boolean
      needsScribe: boolean
      photoObjectKey: string | null
      photoSha256: string | null
      eligibleForAllocation: boolean
      appliedAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["applicantAllocationInput"]>
    composites: {}
  }

  type ApplicantAllocationInputGetPayload<S extends boolean | null | undefined | ApplicantAllocationInputDefaultArgs> = $Result.GetResult<Prisma.$ApplicantAllocationInputPayload, S>

  type ApplicantAllocationInputCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApplicantAllocationInputFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplicantAllocationInputCountAggregateInputType | true
    }

  export interface ApplicantAllocationInputDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ApplicantAllocationInput'], meta: { name: 'ApplicantAllocationInput' } }
    /**
     * Find zero or one ApplicantAllocationInput that matches the filter.
     * @param {ApplicantAllocationInputFindUniqueArgs} args - Arguments to find a ApplicantAllocationInput
     * @example
     * // Get one ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicantAllocationInputFindUniqueArgs>(args: SelectSubset<T, ApplicantAllocationInputFindUniqueArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ApplicantAllocationInput that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApplicantAllocationInputFindUniqueOrThrowArgs} args - Arguments to find a ApplicantAllocationInput
     * @example
     * // Get one ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicantAllocationInputFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicantAllocationInputFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ApplicantAllocationInput that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputFindFirstArgs} args - Arguments to find a ApplicantAllocationInput
     * @example
     * // Get one ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicantAllocationInputFindFirstArgs>(args?: SelectSubset<T, ApplicantAllocationInputFindFirstArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ApplicantAllocationInput that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputFindFirstOrThrowArgs} args - Arguments to find a ApplicantAllocationInput
     * @example
     * // Get one ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicantAllocationInputFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicantAllocationInputFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ApplicantAllocationInputs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ApplicantAllocationInputs
     * const applicantAllocationInputs = await prisma.applicantAllocationInput.findMany()
     * 
     * // Get first 10 ApplicantAllocationInputs
     * const applicantAllocationInputs = await prisma.applicantAllocationInput.findMany({ take: 10 })
     * 
     * // Only select the `applicantId`
     * const applicantAllocationInputWithApplicantIdOnly = await prisma.applicantAllocationInput.findMany({ select: { applicantId: true } })
     * 
     */
    findMany<T extends ApplicantAllocationInputFindManyArgs>(args?: SelectSubset<T, ApplicantAllocationInputFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ApplicantAllocationInput.
     * @param {ApplicantAllocationInputCreateArgs} args - Arguments to create a ApplicantAllocationInput.
     * @example
     * // Create one ApplicantAllocationInput
     * const ApplicantAllocationInput = await prisma.applicantAllocationInput.create({
     *   data: {
     *     // ... data to create a ApplicantAllocationInput
     *   }
     * })
     * 
     */
    create<T extends ApplicantAllocationInputCreateArgs>(args: SelectSubset<T, ApplicantAllocationInputCreateArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ApplicantAllocationInputs.
     * @param {ApplicantAllocationInputCreateManyArgs} args - Arguments to create many ApplicantAllocationInputs.
     * @example
     * // Create many ApplicantAllocationInputs
     * const applicantAllocationInput = await prisma.applicantAllocationInput.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicantAllocationInputCreateManyArgs>(args?: SelectSubset<T, ApplicantAllocationInputCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ApplicantAllocationInputs and returns the data saved in the database.
     * @param {ApplicantAllocationInputCreateManyAndReturnArgs} args - Arguments to create many ApplicantAllocationInputs.
     * @example
     * // Create many ApplicantAllocationInputs
     * const applicantAllocationInput = await prisma.applicantAllocationInput.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ApplicantAllocationInputs and only return the `applicantId`
     * const applicantAllocationInputWithApplicantIdOnly = await prisma.applicantAllocationInput.createManyAndReturn({
     *   select: { applicantId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicantAllocationInputCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicantAllocationInputCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ApplicantAllocationInput.
     * @param {ApplicantAllocationInputDeleteArgs} args - Arguments to delete one ApplicantAllocationInput.
     * @example
     * // Delete one ApplicantAllocationInput
     * const ApplicantAllocationInput = await prisma.applicantAllocationInput.delete({
     *   where: {
     *     // ... filter to delete one ApplicantAllocationInput
     *   }
     * })
     * 
     */
    delete<T extends ApplicantAllocationInputDeleteArgs>(args: SelectSubset<T, ApplicantAllocationInputDeleteArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ApplicantAllocationInput.
     * @param {ApplicantAllocationInputUpdateArgs} args - Arguments to update one ApplicantAllocationInput.
     * @example
     * // Update one ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicantAllocationInputUpdateArgs>(args: SelectSubset<T, ApplicantAllocationInputUpdateArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ApplicantAllocationInputs.
     * @param {ApplicantAllocationInputDeleteManyArgs} args - Arguments to filter ApplicantAllocationInputs to delete.
     * @example
     * // Delete a few ApplicantAllocationInputs
     * const { count } = await prisma.applicantAllocationInput.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicantAllocationInputDeleteManyArgs>(args?: SelectSubset<T, ApplicantAllocationInputDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApplicantAllocationInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ApplicantAllocationInputs
     * const applicantAllocationInput = await prisma.applicantAllocationInput.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicantAllocationInputUpdateManyArgs>(args: SelectSubset<T, ApplicantAllocationInputUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApplicantAllocationInputs and returns the data updated in the database.
     * @param {ApplicantAllocationInputUpdateManyAndReturnArgs} args - Arguments to update many ApplicantAllocationInputs.
     * @example
     * // Update many ApplicantAllocationInputs
     * const applicantAllocationInput = await prisma.applicantAllocationInput.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ApplicantAllocationInputs and only return the `applicantId`
     * const applicantAllocationInputWithApplicantIdOnly = await prisma.applicantAllocationInput.updateManyAndReturn({
     *   select: { applicantId: true },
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
    updateManyAndReturn<T extends ApplicantAllocationInputUpdateManyAndReturnArgs>(args: SelectSubset<T, ApplicantAllocationInputUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ApplicantAllocationInput.
     * @param {ApplicantAllocationInputUpsertArgs} args - Arguments to update or create a ApplicantAllocationInput.
     * @example
     * // Update or create a ApplicantAllocationInput
     * const applicantAllocationInput = await prisma.applicantAllocationInput.upsert({
     *   create: {
     *     // ... data to create a ApplicantAllocationInput
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ApplicantAllocationInput we want to update
     *   }
     * })
     */
    upsert<T extends ApplicantAllocationInputUpsertArgs>(args: SelectSubset<T, ApplicantAllocationInputUpsertArgs<ExtArgs>>): Prisma__ApplicantAllocationInputClient<$Result.GetResult<Prisma.$ApplicantAllocationInputPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ApplicantAllocationInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputCountArgs} args - Arguments to filter ApplicantAllocationInputs to count.
     * @example
     * // Count the number of ApplicantAllocationInputs
     * const count = await prisma.applicantAllocationInput.count({
     *   where: {
     *     // ... the filter for the ApplicantAllocationInputs we want to count
     *   }
     * })
    **/
    count<T extends ApplicantAllocationInputCountArgs>(
      args?: Subset<T, ApplicantAllocationInputCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicantAllocationInputCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ApplicantAllocationInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ApplicantAllocationInputAggregateArgs>(args: Subset<T, ApplicantAllocationInputAggregateArgs>): Prisma.PrismaPromise<GetApplicantAllocationInputAggregateType<T>>

    /**
     * Group by ApplicantAllocationInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicantAllocationInputGroupByArgs} args - Group by arguments.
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
      T extends ApplicantAllocationInputGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicantAllocationInputGroupByArgs['orderBy'] }
        : { orderBy?: ApplicantAllocationInputGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ApplicantAllocationInputGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicantAllocationInputGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ApplicantAllocationInput model
   */
  readonly fields: ApplicantAllocationInputFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ApplicantAllocationInput.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicantAllocationInputClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ApplicantAllocationInput model
   */
  interface ApplicantAllocationInputFieldRefs {
    readonly applicantId: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly examCycle: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly prefDistrict1: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly prefDistrict2: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly prefDistrict3: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly needsGroundFloor: FieldRef<"ApplicantAllocationInput", 'Boolean'>
    readonly needsScribe: FieldRef<"ApplicantAllocationInput", 'Boolean'>
    readonly photoObjectKey: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly photoSha256: FieldRef<"ApplicantAllocationInput", 'String'>
    readonly eligibleForAllocation: FieldRef<"ApplicantAllocationInput", 'Boolean'>
    readonly appliedAt: FieldRef<"ApplicantAllocationInput", 'DateTime'>
    readonly updatedAt: FieldRef<"ApplicantAllocationInput", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ApplicantAllocationInput findUnique
   */
  export type ApplicantAllocationInputFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter, which ApplicantAllocationInput to fetch.
     */
    where: ApplicantAllocationInputWhereUniqueInput
  }

  /**
   * ApplicantAllocationInput findUniqueOrThrow
   */
  export type ApplicantAllocationInputFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter, which ApplicantAllocationInput to fetch.
     */
    where: ApplicantAllocationInputWhereUniqueInput
  }

  /**
   * ApplicantAllocationInput findFirst
   */
  export type ApplicantAllocationInputFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter, which ApplicantAllocationInput to fetch.
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicantAllocationInputs to fetch.
     */
    orderBy?: ApplicantAllocationInputOrderByWithRelationInput | ApplicantAllocationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApplicantAllocationInputs.
     */
    cursor?: ApplicantAllocationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicantAllocationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicantAllocationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApplicantAllocationInputs.
     */
    distinct?: ApplicantAllocationInputScalarFieldEnum | ApplicantAllocationInputScalarFieldEnum[]
  }

  /**
   * ApplicantAllocationInput findFirstOrThrow
   */
  export type ApplicantAllocationInputFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter, which ApplicantAllocationInput to fetch.
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicantAllocationInputs to fetch.
     */
    orderBy?: ApplicantAllocationInputOrderByWithRelationInput | ApplicantAllocationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApplicantAllocationInputs.
     */
    cursor?: ApplicantAllocationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicantAllocationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicantAllocationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApplicantAllocationInputs.
     */
    distinct?: ApplicantAllocationInputScalarFieldEnum | ApplicantAllocationInputScalarFieldEnum[]
  }

  /**
   * ApplicantAllocationInput findMany
   */
  export type ApplicantAllocationInputFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter, which ApplicantAllocationInputs to fetch.
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicantAllocationInputs to fetch.
     */
    orderBy?: ApplicantAllocationInputOrderByWithRelationInput | ApplicantAllocationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ApplicantAllocationInputs.
     */
    cursor?: ApplicantAllocationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicantAllocationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicantAllocationInputs.
     */
    skip?: number
    distinct?: ApplicantAllocationInputScalarFieldEnum | ApplicantAllocationInputScalarFieldEnum[]
  }

  /**
   * ApplicantAllocationInput create
   */
  export type ApplicantAllocationInputCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * The data needed to create a ApplicantAllocationInput.
     */
    data: XOR<ApplicantAllocationInputCreateInput, ApplicantAllocationInputUncheckedCreateInput>
  }

  /**
   * ApplicantAllocationInput createMany
   */
  export type ApplicantAllocationInputCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ApplicantAllocationInputs.
     */
    data: ApplicantAllocationInputCreateManyInput | ApplicantAllocationInputCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApplicantAllocationInput createManyAndReturn
   */
  export type ApplicantAllocationInputCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * The data used to create many ApplicantAllocationInputs.
     */
    data: ApplicantAllocationInputCreateManyInput | ApplicantAllocationInputCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApplicantAllocationInput update
   */
  export type ApplicantAllocationInputUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * The data needed to update a ApplicantAllocationInput.
     */
    data: XOR<ApplicantAllocationInputUpdateInput, ApplicantAllocationInputUncheckedUpdateInput>
    /**
     * Choose, which ApplicantAllocationInput to update.
     */
    where: ApplicantAllocationInputWhereUniqueInput
  }

  /**
   * ApplicantAllocationInput updateMany
   */
  export type ApplicantAllocationInputUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ApplicantAllocationInputs.
     */
    data: XOR<ApplicantAllocationInputUpdateManyMutationInput, ApplicantAllocationInputUncheckedUpdateManyInput>
    /**
     * Filter which ApplicantAllocationInputs to update
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * Limit how many ApplicantAllocationInputs to update.
     */
    limit?: number
  }

  /**
   * ApplicantAllocationInput updateManyAndReturn
   */
  export type ApplicantAllocationInputUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * The data used to update ApplicantAllocationInputs.
     */
    data: XOR<ApplicantAllocationInputUpdateManyMutationInput, ApplicantAllocationInputUncheckedUpdateManyInput>
    /**
     * Filter which ApplicantAllocationInputs to update
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * Limit how many ApplicantAllocationInputs to update.
     */
    limit?: number
  }

  /**
   * ApplicantAllocationInput upsert
   */
  export type ApplicantAllocationInputUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * The filter to search for the ApplicantAllocationInput to update in case it exists.
     */
    where: ApplicantAllocationInputWhereUniqueInput
    /**
     * In case the ApplicantAllocationInput found by the `where` argument doesn't exist, create a new ApplicantAllocationInput with this data.
     */
    create: XOR<ApplicantAllocationInputCreateInput, ApplicantAllocationInputUncheckedCreateInput>
    /**
     * In case the ApplicantAllocationInput was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicantAllocationInputUpdateInput, ApplicantAllocationInputUncheckedUpdateInput>
  }

  /**
   * ApplicantAllocationInput delete
   */
  export type ApplicantAllocationInputDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
    /**
     * Filter which ApplicantAllocationInput to delete.
     */
    where: ApplicantAllocationInputWhereUniqueInput
  }

  /**
   * ApplicantAllocationInput deleteMany
   */
  export type ApplicantAllocationInputDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApplicantAllocationInputs to delete
     */
    where?: ApplicantAllocationInputWhereInput
    /**
     * Limit how many ApplicantAllocationInputs to delete.
     */
    limit?: number
  }

  /**
   * ApplicantAllocationInput without action
   */
  export type ApplicantAllocationInputDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicantAllocationInput
     */
    select?: ApplicantAllocationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicantAllocationInput
     */
    omit?: ApplicantAllocationInputOmit<ExtArgs> | null
  }


  /**
   * Model Centre
   */

  export type AggregateCentre = {
    _count: CentreCountAggregateOutputType | null
    _min: CentreMinAggregateOutputType | null
    _max: CentreMaxAggregateOutputType | null
  }

  export type CentreMinAggregateOutputType = {
    id: string | null
    code: string | null
    districtCode: string | null
    name: string | null
    status: $Enums.CentreStatus | null
  }

  export type CentreMaxAggregateOutputType = {
    id: string | null
    code: string | null
    districtCode: string | null
    name: string | null
    status: $Enums.CentreStatus | null
  }

  export type CentreCountAggregateOutputType = {
    id: number
    code: number
    districtCode: number
    name: number
    status: number
    _all: number
  }


  export type CentreMinAggregateInputType = {
    id?: true
    code?: true
    districtCode?: true
    name?: true
    status?: true
  }

  export type CentreMaxAggregateInputType = {
    id?: true
    code?: true
    districtCode?: true
    name?: true
    status?: true
  }

  export type CentreCountAggregateInputType = {
    id?: true
    code?: true
    districtCode?: true
    name?: true
    status?: true
    _all?: true
  }

  export type CentreAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Centre to aggregate.
     */
    where?: CentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Centres to fetch.
     */
    orderBy?: CentreOrderByWithRelationInput | CentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Centres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Centres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Centres
    **/
    _count?: true | CentreCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CentreMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CentreMaxAggregateInputType
  }

  export type GetCentreAggregateType<T extends CentreAggregateArgs> = {
        [P in keyof T & keyof AggregateCentre]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCentre[P]>
      : GetScalarType<T[P], AggregateCentre[P]>
  }




  export type CentreGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CentreWhereInput
    orderBy?: CentreOrderByWithAggregationInput | CentreOrderByWithAggregationInput[]
    by: CentreScalarFieldEnum[] | CentreScalarFieldEnum
    having?: CentreScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CentreCountAggregateInputType | true
    _min?: CentreMinAggregateInputType
    _max?: CentreMaxAggregateInputType
  }

  export type CentreGroupByOutputType = {
    id: string
    code: string
    districtCode: string
    name: string
    status: $Enums.CentreStatus
    _count: CentreCountAggregateOutputType | null
    _min: CentreMinAggregateOutputType | null
    _max: CentreMaxAggregateOutputType | null
  }

  type GetCentreGroupByPayload<T extends CentreGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CentreGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CentreGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CentreGroupByOutputType[P]>
            : GetScalarType<T[P], CentreGroupByOutputType[P]>
        }
      >
    >


  export type CentreSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    districtCode?: boolean
    name?: boolean
    status?: boolean
    shifts?: boolean | Centre$shiftsArgs<ExtArgs>
    _count?: boolean | CentreCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["centre"]>

  export type CentreSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    districtCode?: boolean
    name?: boolean
    status?: boolean
  }, ExtArgs["result"]["centre"]>

  export type CentreSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    districtCode?: boolean
    name?: boolean
    status?: boolean
  }, ExtArgs["result"]["centre"]>

  export type CentreSelectScalar = {
    id?: boolean
    code?: boolean
    districtCode?: boolean
    name?: boolean
    status?: boolean
  }

  export type CentreOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "districtCode" | "name" | "status", ExtArgs["result"]["centre"]>
  export type CentreInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shifts?: boolean | Centre$shiftsArgs<ExtArgs>
    _count?: boolean | CentreCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CentreIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CentreIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CentrePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Centre"
    objects: {
      shifts: Prisma.$CentreShiftPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      districtCode: string
      name: string
      status: $Enums.CentreStatus
    }, ExtArgs["result"]["centre"]>
    composites: {}
  }

  type CentreGetPayload<S extends boolean | null | undefined | CentreDefaultArgs> = $Result.GetResult<Prisma.$CentrePayload, S>

  type CentreCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CentreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CentreCountAggregateInputType | true
    }

  export interface CentreDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Centre'], meta: { name: 'Centre' } }
    /**
     * Find zero or one Centre that matches the filter.
     * @param {CentreFindUniqueArgs} args - Arguments to find a Centre
     * @example
     * // Get one Centre
     * const centre = await prisma.centre.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CentreFindUniqueArgs>(args: SelectSubset<T, CentreFindUniqueArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Centre that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CentreFindUniqueOrThrowArgs} args - Arguments to find a Centre
     * @example
     * // Get one Centre
     * const centre = await prisma.centre.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CentreFindUniqueOrThrowArgs>(args: SelectSubset<T, CentreFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Centre that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreFindFirstArgs} args - Arguments to find a Centre
     * @example
     * // Get one Centre
     * const centre = await prisma.centre.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CentreFindFirstArgs>(args?: SelectSubset<T, CentreFindFirstArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Centre that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreFindFirstOrThrowArgs} args - Arguments to find a Centre
     * @example
     * // Get one Centre
     * const centre = await prisma.centre.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CentreFindFirstOrThrowArgs>(args?: SelectSubset<T, CentreFindFirstOrThrowArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Centres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Centres
     * const centres = await prisma.centre.findMany()
     * 
     * // Get first 10 Centres
     * const centres = await prisma.centre.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const centreWithIdOnly = await prisma.centre.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CentreFindManyArgs>(args?: SelectSubset<T, CentreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Centre.
     * @param {CentreCreateArgs} args - Arguments to create a Centre.
     * @example
     * // Create one Centre
     * const Centre = await prisma.centre.create({
     *   data: {
     *     // ... data to create a Centre
     *   }
     * })
     * 
     */
    create<T extends CentreCreateArgs>(args: SelectSubset<T, CentreCreateArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Centres.
     * @param {CentreCreateManyArgs} args - Arguments to create many Centres.
     * @example
     * // Create many Centres
     * const centre = await prisma.centre.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CentreCreateManyArgs>(args?: SelectSubset<T, CentreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Centres and returns the data saved in the database.
     * @param {CentreCreateManyAndReturnArgs} args - Arguments to create many Centres.
     * @example
     * // Create many Centres
     * const centre = await prisma.centre.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Centres and only return the `id`
     * const centreWithIdOnly = await prisma.centre.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CentreCreateManyAndReturnArgs>(args?: SelectSubset<T, CentreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Centre.
     * @param {CentreDeleteArgs} args - Arguments to delete one Centre.
     * @example
     * // Delete one Centre
     * const Centre = await prisma.centre.delete({
     *   where: {
     *     // ... filter to delete one Centre
     *   }
     * })
     * 
     */
    delete<T extends CentreDeleteArgs>(args: SelectSubset<T, CentreDeleteArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Centre.
     * @param {CentreUpdateArgs} args - Arguments to update one Centre.
     * @example
     * // Update one Centre
     * const centre = await prisma.centre.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CentreUpdateArgs>(args: SelectSubset<T, CentreUpdateArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Centres.
     * @param {CentreDeleteManyArgs} args - Arguments to filter Centres to delete.
     * @example
     * // Delete a few Centres
     * const { count } = await prisma.centre.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CentreDeleteManyArgs>(args?: SelectSubset<T, CentreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Centres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Centres
     * const centre = await prisma.centre.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CentreUpdateManyArgs>(args: SelectSubset<T, CentreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Centres and returns the data updated in the database.
     * @param {CentreUpdateManyAndReturnArgs} args - Arguments to update many Centres.
     * @example
     * // Update many Centres
     * const centre = await prisma.centre.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Centres and only return the `id`
     * const centreWithIdOnly = await prisma.centre.updateManyAndReturn({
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
    updateManyAndReturn<T extends CentreUpdateManyAndReturnArgs>(args: SelectSubset<T, CentreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Centre.
     * @param {CentreUpsertArgs} args - Arguments to update or create a Centre.
     * @example
     * // Update or create a Centre
     * const centre = await prisma.centre.upsert({
     *   create: {
     *     // ... data to create a Centre
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Centre we want to update
     *   }
     * })
     */
    upsert<T extends CentreUpsertArgs>(args: SelectSubset<T, CentreUpsertArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Centres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreCountArgs} args - Arguments to filter Centres to count.
     * @example
     * // Count the number of Centres
     * const count = await prisma.centre.count({
     *   where: {
     *     // ... the filter for the Centres we want to count
     *   }
     * })
    **/
    count<T extends CentreCountArgs>(
      args?: Subset<T, CentreCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CentreCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Centre.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CentreAggregateArgs>(args: Subset<T, CentreAggregateArgs>): Prisma.PrismaPromise<GetCentreAggregateType<T>>

    /**
     * Group by Centre.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreGroupByArgs} args - Group by arguments.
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
      T extends CentreGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CentreGroupByArgs['orderBy'] }
        : { orderBy?: CentreGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CentreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCentreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Centre model
   */
  readonly fields: CentreFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Centre.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CentreClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shifts<T extends Centre$shiftsArgs<ExtArgs> = {}>(args?: Subset<T, Centre$shiftsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Centre model
   */
  interface CentreFieldRefs {
    readonly id: FieldRef<"Centre", 'String'>
    readonly code: FieldRef<"Centre", 'String'>
    readonly districtCode: FieldRef<"Centre", 'String'>
    readonly name: FieldRef<"Centre", 'String'>
    readonly status: FieldRef<"Centre", 'CentreStatus'>
  }
    

  // Custom InputTypes
  /**
   * Centre findUnique
   */
  export type CentreFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter, which Centre to fetch.
     */
    where: CentreWhereUniqueInput
  }

  /**
   * Centre findUniqueOrThrow
   */
  export type CentreFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter, which Centre to fetch.
     */
    where: CentreWhereUniqueInput
  }

  /**
   * Centre findFirst
   */
  export type CentreFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter, which Centre to fetch.
     */
    where?: CentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Centres to fetch.
     */
    orderBy?: CentreOrderByWithRelationInput | CentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Centres.
     */
    cursor?: CentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Centres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Centres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Centres.
     */
    distinct?: CentreScalarFieldEnum | CentreScalarFieldEnum[]
  }

  /**
   * Centre findFirstOrThrow
   */
  export type CentreFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter, which Centre to fetch.
     */
    where?: CentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Centres to fetch.
     */
    orderBy?: CentreOrderByWithRelationInput | CentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Centres.
     */
    cursor?: CentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Centres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Centres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Centres.
     */
    distinct?: CentreScalarFieldEnum | CentreScalarFieldEnum[]
  }

  /**
   * Centre findMany
   */
  export type CentreFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter, which Centres to fetch.
     */
    where?: CentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Centres to fetch.
     */
    orderBy?: CentreOrderByWithRelationInput | CentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Centres.
     */
    cursor?: CentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Centres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Centres.
     */
    skip?: number
    distinct?: CentreScalarFieldEnum | CentreScalarFieldEnum[]
  }

  /**
   * Centre create
   */
  export type CentreCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * The data needed to create a Centre.
     */
    data: XOR<CentreCreateInput, CentreUncheckedCreateInput>
  }

  /**
   * Centre createMany
   */
  export type CentreCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Centres.
     */
    data: CentreCreateManyInput | CentreCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Centre createManyAndReturn
   */
  export type CentreCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * The data used to create many Centres.
     */
    data: CentreCreateManyInput | CentreCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Centre update
   */
  export type CentreUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * The data needed to update a Centre.
     */
    data: XOR<CentreUpdateInput, CentreUncheckedUpdateInput>
    /**
     * Choose, which Centre to update.
     */
    where: CentreWhereUniqueInput
  }

  /**
   * Centre updateMany
   */
  export type CentreUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Centres.
     */
    data: XOR<CentreUpdateManyMutationInput, CentreUncheckedUpdateManyInput>
    /**
     * Filter which Centres to update
     */
    where?: CentreWhereInput
    /**
     * Limit how many Centres to update.
     */
    limit?: number
  }

  /**
   * Centre updateManyAndReturn
   */
  export type CentreUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * The data used to update Centres.
     */
    data: XOR<CentreUpdateManyMutationInput, CentreUncheckedUpdateManyInput>
    /**
     * Filter which Centres to update
     */
    where?: CentreWhereInput
    /**
     * Limit how many Centres to update.
     */
    limit?: number
  }

  /**
   * Centre upsert
   */
  export type CentreUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * The filter to search for the Centre to update in case it exists.
     */
    where: CentreWhereUniqueInput
    /**
     * In case the Centre found by the `where` argument doesn't exist, create a new Centre with this data.
     */
    create: XOR<CentreCreateInput, CentreUncheckedCreateInput>
    /**
     * In case the Centre was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CentreUpdateInput, CentreUncheckedUpdateInput>
  }

  /**
   * Centre delete
   */
  export type CentreDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
    /**
     * Filter which Centre to delete.
     */
    where: CentreWhereUniqueInput
  }

  /**
   * Centre deleteMany
   */
  export type CentreDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Centres to delete
     */
    where?: CentreWhereInput
    /**
     * Limit how many Centres to delete.
     */
    limit?: number
  }

  /**
   * Centre.shifts
   */
  export type Centre$shiftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    where?: CentreShiftWhereInput
    orderBy?: CentreShiftOrderByWithRelationInput | CentreShiftOrderByWithRelationInput[]
    cursor?: CentreShiftWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CentreShiftScalarFieldEnum | CentreShiftScalarFieldEnum[]
  }

  /**
   * Centre without action
   */
  export type CentreDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Centre
     */
    select?: CentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Centre
     */
    omit?: CentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreInclude<ExtArgs> | null
  }


  /**
   * Model CentreShift
   */

  export type AggregateCentreShift = {
    _count: CentreShiftCountAggregateOutputType | null
    _avg: CentreShiftAvgAggregateOutputType | null
    _sum: CentreShiftSumAggregateOutputType | null
    _min: CentreShiftMinAggregateOutputType | null
    _max: CentreShiftMaxAggregateOutputType | null
  }

  export type CentreShiftAvgAggregateOutputType = {
    shiftId: number | null
    totalCapacity: number | null
    groundFloorCapacity: number | null
    scribeCapacity: number | null
    totalAllocated: number | null
    groundFloorAllocated: number | null
    scribeAllocated: number | null
  }

  export type CentreShiftSumAggregateOutputType = {
    shiftId: number | null
    totalCapacity: number | null
    groundFloorCapacity: number | null
    scribeCapacity: number | null
    totalAllocated: number | null
    groundFloorAllocated: number | null
    scribeAllocated: number | null
  }

  export type CentreShiftMinAggregateOutputType = {
    id: string | null
    centreId: string | null
    shiftId: number | null
    totalCapacity: number | null
    groundFloorCapacity: number | null
    scribeCapacity: number | null
    totalAllocated: number | null
    groundFloorAllocated: number | null
    scribeAllocated: number | null
    status: $Enums.CentreStatus | null
  }

  export type CentreShiftMaxAggregateOutputType = {
    id: string | null
    centreId: string | null
    shiftId: number | null
    totalCapacity: number | null
    groundFloorCapacity: number | null
    scribeCapacity: number | null
    totalAllocated: number | null
    groundFloorAllocated: number | null
    scribeAllocated: number | null
    status: $Enums.CentreStatus | null
  }

  export type CentreShiftCountAggregateOutputType = {
    id: number
    centreId: number
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated: number
    groundFloorAllocated: number
    scribeAllocated: number
    status: number
    _all: number
  }


  export type CentreShiftAvgAggregateInputType = {
    shiftId?: true
    totalCapacity?: true
    groundFloorCapacity?: true
    scribeCapacity?: true
    totalAllocated?: true
    groundFloorAllocated?: true
    scribeAllocated?: true
  }

  export type CentreShiftSumAggregateInputType = {
    shiftId?: true
    totalCapacity?: true
    groundFloorCapacity?: true
    scribeCapacity?: true
    totalAllocated?: true
    groundFloorAllocated?: true
    scribeAllocated?: true
  }

  export type CentreShiftMinAggregateInputType = {
    id?: true
    centreId?: true
    shiftId?: true
    totalCapacity?: true
    groundFloorCapacity?: true
    scribeCapacity?: true
    totalAllocated?: true
    groundFloorAllocated?: true
    scribeAllocated?: true
    status?: true
  }

  export type CentreShiftMaxAggregateInputType = {
    id?: true
    centreId?: true
    shiftId?: true
    totalCapacity?: true
    groundFloorCapacity?: true
    scribeCapacity?: true
    totalAllocated?: true
    groundFloorAllocated?: true
    scribeAllocated?: true
    status?: true
  }

  export type CentreShiftCountAggregateInputType = {
    id?: true
    centreId?: true
    shiftId?: true
    totalCapacity?: true
    groundFloorCapacity?: true
    scribeCapacity?: true
    totalAllocated?: true
    groundFloorAllocated?: true
    scribeAllocated?: true
    status?: true
    _all?: true
  }

  export type CentreShiftAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CentreShift to aggregate.
     */
    where?: CentreShiftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentreShifts to fetch.
     */
    orderBy?: CentreShiftOrderByWithRelationInput | CentreShiftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CentreShiftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentreShifts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentreShifts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CentreShifts
    **/
    _count?: true | CentreShiftCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CentreShiftAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CentreShiftSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CentreShiftMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CentreShiftMaxAggregateInputType
  }

  export type GetCentreShiftAggregateType<T extends CentreShiftAggregateArgs> = {
        [P in keyof T & keyof AggregateCentreShift]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCentreShift[P]>
      : GetScalarType<T[P], AggregateCentreShift[P]>
  }




  export type CentreShiftGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CentreShiftWhereInput
    orderBy?: CentreShiftOrderByWithAggregationInput | CentreShiftOrderByWithAggregationInput[]
    by: CentreShiftScalarFieldEnum[] | CentreShiftScalarFieldEnum
    having?: CentreShiftScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CentreShiftCountAggregateInputType | true
    _avg?: CentreShiftAvgAggregateInputType
    _sum?: CentreShiftSumAggregateInputType
    _min?: CentreShiftMinAggregateInputType
    _max?: CentreShiftMaxAggregateInputType
  }

  export type CentreShiftGroupByOutputType = {
    id: string
    centreId: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated: number
    groundFloorAllocated: number
    scribeAllocated: number
    status: $Enums.CentreStatus
    _count: CentreShiftCountAggregateOutputType | null
    _avg: CentreShiftAvgAggregateOutputType | null
    _sum: CentreShiftSumAggregateOutputType | null
    _min: CentreShiftMinAggregateOutputType | null
    _max: CentreShiftMaxAggregateOutputType | null
  }

  type GetCentreShiftGroupByPayload<T extends CentreShiftGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CentreShiftGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CentreShiftGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CentreShiftGroupByOutputType[P]>
            : GetScalarType<T[P], CentreShiftGroupByOutputType[P]>
        }
      >
    >


  export type CentreShiftSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    centreId?: boolean
    shiftId?: boolean
    totalCapacity?: boolean
    groundFloorCapacity?: boolean
    scribeCapacity?: boolean
    totalAllocated?: boolean
    groundFloorAllocated?: boolean
    scribeAllocated?: boolean
    status?: boolean
    centre?: boolean | CentreDefaultArgs<ExtArgs>
    assignments?: boolean | CentreShift$assignmentsArgs<ExtArgs>
    _count?: boolean | CentreShiftCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["centreShift"]>

  export type CentreShiftSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    centreId?: boolean
    shiftId?: boolean
    totalCapacity?: boolean
    groundFloorCapacity?: boolean
    scribeCapacity?: boolean
    totalAllocated?: boolean
    groundFloorAllocated?: boolean
    scribeAllocated?: boolean
    status?: boolean
    centre?: boolean | CentreDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["centreShift"]>

  export type CentreShiftSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    centreId?: boolean
    shiftId?: boolean
    totalCapacity?: boolean
    groundFloorCapacity?: boolean
    scribeCapacity?: boolean
    totalAllocated?: boolean
    groundFloorAllocated?: boolean
    scribeAllocated?: boolean
    status?: boolean
    centre?: boolean | CentreDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["centreShift"]>

  export type CentreShiftSelectScalar = {
    id?: boolean
    centreId?: boolean
    shiftId?: boolean
    totalCapacity?: boolean
    groundFloorCapacity?: boolean
    scribeCapacity?: boolean
    totalAllocated?: boolean
    groundFloorAllocated?: boolean
    scribeAllocated?: boolean
    status?: boolean
  }

  export type CentreShiftOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "centreId" | "shiftId" | "totalCapacity" | "groundFloorCapacity" | "scribeCapacity" | "totalAllocated" | "groundFloorAllocated" | "scribeAllocated" | "status", ExtArgs["result"]["centreShift"]>
  export type CentreShiftInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centre?: boolean | CentreDefaultArgs<ExtArgs>
    assignments?: boolean | CentreShift$assignmentsArgs<ExtArgs>
    _count?: boolean | CentreShiftCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CentreShiftIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centre?: boolean | CentreDefaultArgs<ExtArgs>
  }
  export type CentreShiftIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centre?: boolean | CentreDefaultArgs<ExtArgs>
  }

  export type $CentreShiftPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CentreShift"
    objects: {
      centre: Prisma.$CentrePayload<ExtArgs>
      assignments: Prisma.$SeatAssignmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      centreId: string
      shiftId: number
      totalCapacity: number
      groundFloorCapacity: number
      scribeCapacity: number
      totalAllocated: number
      groundFloorAllocated: number
      scribeAllocated: number
      status: $Enums.CentreStatus
    }, ExtArgs["result"]["centreShift"]>
    composites: {}
  }

  type CentreShiftGetPayload<S extends boolean | null | undefined | CentreShiftDefaultArgs> = $Result.GetResult<Prisma.$CentreShiftPayload, S>

  type CentreShiftCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CentreShiftFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CentreShiftCountAggregateInputType | true
    }

  export interface CentreShiftDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CentreShift'], meta: { name: 'CentreShift' } }
    /**
     * Find zero or one CentreShift that matches the filter.
     * @param {CentreShiftFindUniqueArgs} args - Arguments to find a CentreShift
     * @example
     * // Get one CentreShift
     * const centreShift = await prisma.centreShift.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CentreShiftFindUniqueArgs>(args: SelectSubset<T, CentreShiftFindUniqueArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CentreShift that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CentreShiftFindUniqueOrThrowArgs} args - Arguments to find a CentreShift
     * @example
     * // Get one CentreShift
     * const centreShift = await prisma.centreShift.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CentreShiftFindUniqueOrThrowArgs>(args: SelectSubset<T, CentreShiftFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CentreShift that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftFindFirstArgs} args - Arguments to find a CentreShift
     * @example
     * // Get one CentreShift
     * const centreShift = await prisma.centreShift.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CentreShiftFindFirstArgs>(args?: SelectSubset<T, CentreShiftFindFirstArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CentreShift that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftFindFirstOrThrowArgs} args - Arguments to find a CentreShift
     * @example
     * // Get one CentreShift
     * const centreShift = await prisma.centreShift.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CentreShiftFindFirstOrThrowArgs>(args?: SelectSubset<T, CentreShiftFindFirstOrThrowArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CentreShifts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CentreShifts
     * const centreShifts = await prisma.centreShift.findMany()
     * 
     * // Get first 10 CentreShifts
     * const centreShifts = await prisma.centreShift.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const centreShiftWithIdOnly = await prisma.centreShift.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CentreShiftFindManyArgs>(args?: SelectSubset<T, CentreShiftFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CentreShift.
     * @param {CentreShiftCreateArgs} args - Arguments to create a CentreShift.
     * @example
     * // Create one CentreShift
     * const CentreShift = await prisma.centreShift.create({
     *   data: {
     *     // ... data to create a CentreShift
     *   }
     * })
     * 
     */
    create<T extends CentreShiftCreateArgs>(args: SelectSubset<T, CentreShiftCreateArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CentreShifts.
     * @param {CentreShiftCreateManyArgs} args - Arguments to create many CentreShifts.
     * @example
     * // Create many CentreShifts
     * const centreShift = await prisma.centreShift.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CentreShiftCreateManyArgs>(args?: SelectSubset<T, CentreShiftCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CentreShifts and returns the data saved in the database.
     * @param {CentreShiftCreateManyAndReturnArgs} args - Arguments to create many CentreShifts.
     * @example
     * // Create many CentreShifts
     * const centreShift = await prisma.centreShift.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CentreShifts and only return the `id`
     * const centreShiftWithIdOnly = await prisma.centreShift.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CentreShiftCreateManyAndReturnArgs>(args?: SelectSubset<T, CentreShiftCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CentreShift.
     * @param {CentreShiftDeleteArgs} args - Arguments to delete one CentreShift.
     * @example
     * // Delete one CentreShift
     * const CentreShift = await prisma.centreShift.delete({
     *   where: {
     *     // ... filter to delete one CentreShift
     *   }
     * })
     * 
     */
    delete<T extends CentreShiftDeleteArgs>(args: SelectSubset<T, CentreShiftDeleteArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CentreShift.
     * @param {CentreShiftUpdateArgs} args - Arguments to update one CentreShift.
     * @example
     * // Update one CentreShift
     * const centreShift = await prisma.centreShift.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CentreShiftUpdateArgs>(args: SelectSubset<T, CentreShiftUpdateArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CentreShifts.
     * @param {CentreShiftDeleteManyArgs} args - Arguments to filter CentreShifts to delete.
     * @example
     * // Delete a few CentreShifts
     * const { count } = await prisma.centreShift.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CentreShiftDeleteManyArgs>(args?: SelectSubset<T, CentreShiftDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CentreShifts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CentreShifts
     * const centreShift = await prisma.centreShift.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CentreShiftUpdateManyArgs>(args: SelectSubset<T, CentreShiftUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CentreShifts and returns the data updated in the database.
     * @param {CentreShiftUpdateManyAndReturnArgs} args - Arguments to update many CentreShifts.
     * @example
     * // Update many CentreShifts
     * const centreShift = await prisma.centreShift.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CentreShifts and only return the `id`
     * const centreShiftWithIdOnly = await prisma.centreShift.updateManyAndReturn({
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
    updateManyAndReturn<T extends CentreShiftUpdateManyAndReturnArgs>(args: SelectSubset<T, CentreShiftUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CentreShift.
     * @param {CentreShiftUpsertArgs} args - Arguments to update or create a CentreShift.
     * @example
     * // Update or create a CentreShift
     * const centreShift = await prisma.centreShift.upsert({
     *   create: {
     *     // ... data to create a CentreShift
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CentreShift we want to update
     *   }
     * })
     */
    upsert<T extends CentreShiftUpsertArgs>(args: SelectSubset<T, CentreShiftUpsertArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CentreShifts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftCountArgs} args - Arguments to filter CentreShifts to count.
     * @example
     * // Count the number of CentreShifts
     * const count = await prisma.centreShift.count({
     *   where: {
     *     // ... the filter for the CentreShifts we want to count
     *   }
     * })
    **/
    count<T extends CentreShiftCountArgs>(
      args?: Subset<T, CentreShiftCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CentreShiftCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CentreShift.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CentreShiftAggregateArgs>(args: Subset<T, CentreShiftAggregateArgs>): Prisma.PrismaPromise<GetCentreShiftAggregateType<T>>

    /**
     * Group by CentreShift.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentreShiftGroupByArgs} args - Group by arguments.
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
      T extends CentreShiftGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CentreShiftGroupByArgs['orderBy'] }
        : { orderBy?: CentreShiftGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CentreShiftGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCentreShiftGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CentreShift model
   */
  readonly fields: CentreShiftFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CentreShift.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CentreShiftClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    centre<T extends CentreDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CentreDefaultArgs<ExtArgs>>): Prisma__CentreClient<$Result.GetResult<Prisma.$CentrePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    assignments<T extends CentreShift$assignmentsArgs<ExtArgs> = {}>(args?: Subset<T, CentreShift$assignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the CentreShift model
   */
  interface CentreShiftFieldRefs {
    readonly id: FieldRef<"CentreShift", 'String'>
    readonly centreId: FieldRef<"CentreShift", 'String'>
    readonly shiftId: FieldRef<"CentreShift", 'Int'>
    readonly totalCapacity: FieldRef<"CentreShift", 'Int'>
    readonly groundFloorCapacity: FieldRef<"CentreShift", 'Int'>
    readonly scribeCapacity: FieldRef<"CentreShift", 'Int'>
    readonly totalAllocated: FieldRef<"CentreShift", 'Int'>
    readonly groundFloorAllocated: FieldRef<"CentreShift", 'Int'>
    readonly scribeAllocated: FieldRef<"CentreShift", 'Int'>
    readonly status: FieldRef<"CentreShift", 'CentreStatus'>
  }
    

  // Custom InputTypes
  /**
   * CentreShift findUnique
   */
  export type CentreShiftFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter, which CentreShift to fetch.
     */
    where: CentreShiftWhereUniqueInput
  }

  /**
   * CentreShift findUniqueOrThrow
   */
  export type CentreShiftFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter, which CentreShift to fetch.
     */
    where: CentreShiftWhereUniqueInput
  }

  /**
   * CentreShift findFirst
   */
  export type CentreShiftFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter, which CentreShift to fetch.
     */
    where?: CentreShiftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentreShifts to fetch.
     */
    orderBy?: CentreShiftOrderByWithRelationInput | CentreShiftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CentreShifts.
     */
    cursor?: CentreShiftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentreShifts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentreShifts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CentreShifts.
     */
    distinct?: CentreShiftScalarFieldEnum | CentreShiftScalarFieldEnum[]
  }

  /**
   * CentreShift findFirstOrThrow
   */
  export type CentreShiftFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter, which CentreShift to fetch.
     */
    where?: CentreShiftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentreShifts to fetch.
     */
    orderBy?: CentreShiftOrderByWithRelationInput | CentreShiftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CentreShifts.
     */
    cursor?: CentreShiftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentreShifts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentreShifts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CentreShifts.
     */
    distinct?: CentreShiftScalarFieldEnum | CentreShiftScalarFieldEnum[]
  }

  /**
   * CentreShift findMany
   */
  export type CentreShiftFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter, which CentreShifts to fetch.
     */
    where?: CentreShiftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentreShifts to fetch.
     */
    orderBy?: CentreShiftOrderByWithRelationInput | CentreShiftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CentreShifts.
     */
    cursor?: CentreShiftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentreShifts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentreShifts.
     */
    skip?: number
    distinct?: CentreShiftScalarFieldEnum | CentreShiftScalarFieldEnum[]
  }

  /**
   * CentreShift create
   */
  export type CentreShiftCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * The data needed to create a CentreShift.
     */
    data: XOR<CentreShiftCreateInput, CentreShiftUncheckedCreateInput>
  }

  /**
   * CentreShift createMany
   */
  export type CentreShiftCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CentreShifts.
     */
    data: CentreShiftCreateManyInput | CentreShiftCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CentreShift createManyAndReturn
   */
  export type CentreShiftCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * The data used to create many CentreShifts.
     */
    data: CentreShiftCreateManyInput | CentreShiftCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CentreShift update
   */
  export type CentreShiftUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * The data needed to update a CentreShift.
     */
    data: XOR<CentreShiftUpdateInput, CentreShiftUncheckedUpdateInput>
    /**
     * Choose, which CentreShift to update.
     */
    where: CentreShiftWhereUniqueInput
  }

  /**
   * CentreShift updateMany
   */
  export type CentreShiftUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CentreShifts.
     */
    data: XOR<CentreShiftUpdateManyMutationInput, CentreShiftUncheckedUpdateManyInput>
    /**
     * Filter which CentreShifts to update
     */
    where?: CentreShiftWhereInput
    /**
     * Limit how many CentreShifts to update.
     */
    limit?: number
  }

  /**
   * CentreShift updateManyAndReturn
   */
  export type CentreShiftUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * The data used to update CentreShifts.
     */
    data: XOR<CentreShiftUpdateManyMutationInput, CentreShiftUncheckedUpdateManyInput>
    /**
     * Filter which CentreShifts to update
     */
    where?: CentreShiftWhereInput
    /**
     * Limit how many CentreShifts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CentreShift upsert
   */
  export type CentreShiftUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * The filter to search for the CentreShift to update in case it exists.
     */
    where: CentreShiftWhereUniqueInput
    /**
     * In case the CentreShift found by the `where` argument doesn't exist, create a new CentreShift with this data.
     */
    create: XOR<CentreShiftCreateInput, CentreShiftUncheckedCreateInput>
    /**
     * In case the CentreShift was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CentreShiftUpdateInput, CentreShiftUncheckedUpdateInput>
  }

  /**
   * CentreShift delete
   */
  export type CentreShiftDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
    /**
     * Filter which CentreShift to delete.
     */
    where: CentreShiftWhereUniqueInput
  }

  /**
   * CentreShift deleteMany
   */
  export type CentreShiftDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CentreShifts to delete
     */
    where?: CentreShiftWhereInput
    /**
     * Limit how many CentreShifts to delete.
     */
    limit?: number
  }

  /**
   * CentreShift.assignments
   */
  export type CentreShift$assignmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    where?: SeatAssignmentWhereInput
    orderBy?: SeatAssignmentOrderByWithRelationInput | SeatAssignmentOrderByWithRelationInput[]
    cursor?: SeatAssignmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SeatAssignmentScalarFieldEnum | SeatAssignmentScalarFieldEnum[]
  }

  /**
   * CentreShift without action
   */
  export type CentreShiftDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentreShift
     */
    select?: CentreShiftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentreShift
     */
    omit?: CentreShiftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentreShiftInclude<ExtArgs> | null
  }


  /**
   * Model AllocationRun
   */

  export type AggregateAllocationRun = {
    _count: AllocationRunCountAggregateOutputType | null
    _avg: AllocationRunAvgAggregateOutputType | null
    _sum: AllocationRunSumAggregateOutputType | null
    _min: AllocationRunMinAggregateOutputType | null
    _max: AllocationRunMaxAggregateOutputType | null
  }

  export type AllocationRunAvgAggregateOutputType = {
    placedCount: number | null
    unplacedCount: number | null
  }

  export type AllocationRunSumAggregateOutputType = {
    placedCount: number | null
    unplacedCount: number | null
  }

  export type AllocationRunMinAggregateOutputType = {
    id: string | null
    runType: $Enums.AllocationRunType | null
    status: $Enums.AllocationRunStatus | null
    resultChecksum: string | null
    placedCount: number | null
    unplacedCount: number | null
    startedAt: Date | null
    completedAt: Date | null
  }

  export type AllocationRunMaxAggregateOutputType = {
    id: string | null
    runType: $Enums.AllocationRunType | null
    status: $Enums.AllocationRunStatus | null
    resultChecksum: string | null
    placedCount: number | null
    unplacedCount: number | null
    startedAt: Date | null
    completedAt: Date | null
  }

  export type AllocationRunCountAggregateOutputType = {
    id: number
    runType: number
    status: number
    resultChecksum: number
    placedCount: number
    unplacedCount: number
    startedAt: number
    completedAt: number
    _all: number
  }


  export type AllocationRunAvgAggregateInputType = {
    placedCount?: true
    unplacedCount?: true
  }

  export type AllocationRunSumAggregateInputType = {
    placedCount?: true
    unplacedCount?: true
  }

  export type AllocationRunMinAggregateInputType = {
    id?: true
    runType?: true
    status?: true
    resultChecksum?: true
    placedCount?: true
    unplacedCount?: true
    startedAt?: true
    completedAt?: true
  }

  export type AllocationRunMaxAggregateInputType = {
    id?: true
    runType?: true
    status?: true
    resultChecksum?: true
    placedCount?: true
    unplacedCount?: true
    startedAt?: true
    completedAt?: true
  }

  export type AllocationRunCountAggregateInputType = {
    id?: true
    runType?: true
    status?: true
    resultChecksum?: true
    placedCount?: true
    unplacedCount?: true
    startedAt?: true
    completedAt?: true
    _all?: true
  }

  export type AllocationRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AllocationRun to aggregate.
     */
    where?: AllocationRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AllocationRuns to fetch.
     */
    orderBy?: AllocationRunOrderByWithRelationInput | AllocationRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AllocationRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AllocationRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AllocationRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AllocationRuns
    **/
    _count?: true | AllocationRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AllocationRunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AllocationRunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AllocationRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AllocationRunMaxAggregateInputType
  }

  export type GetAllocationRunAggregateType<T extends AllocationRunAggregateArgs> = {
        [P in keyof T & keyof AggregateAllocationRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAllocationRun[P]>
      : GetScalarType<T[P], AggregateAllocationRun[P]>
  }




  export type AllocationRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AllocationRunWhereInput
    orderBy?: AllocationRunOrderByWithAggregationInput | AllocationRunOrderByWithAggregationInput[]
    by: AllocationRunScalarFieldEnum[] | AllocationRunScalarFieldEnum
    having?: AllocationRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AllocationRunCountAggregateInputType | true
    _avg?: AllocationRunAvgAggregateInputType
    _sum?: AllocationRunSumAggregateInputType
    _min?: AllocationRunMinAggregateInputType
    _max?: AllocationRunMaxAggregateInputType
  }

  export type AllocationRunGroupByOutputType = {
    id: string
    runType: $Enums.AllocationRunType
    status: $Enums.AllocationRunStatus
    resultChecksum: string | null
    placedCount: number
    unplacedCount: number
    startedAt: Date
    completedAt: Date | null
    _count: AllocationRunCountAggregateOutputType | null
    _avg: AllocationRunAvgAggregateOutputType | null
    _sum: AllocationRunSumAggregateOutputType | null
    _min: AllocationRunMinAggregateOutputType | null
    _max: AllocationRunMaxAggregateOutputType | null
  }

  type GetAllocationRunGroupByPayload<T extends AllocationRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AllocationRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AllocationRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AllocationRunGroupByOutputType[P]>
            : GetScalarType<T[P], AllocationRunGroupByOutputType[P]>
        }
      >
    >


  export type AllocationRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runType?: boolean
    status?: boolean
    resultChecksum?: boolean
    placedCount?: boolean
    unplacedCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
  }, ExtArgs["result"]["allocationRun"]>

  export type AllocationRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runType?: boolean
    status?: boolean
    resultChecksum?: boolean
    placedCount?: boolean
    unplacedCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
  }, ExtArgs["result"]["allocationRun"]>

  export type AllocationRunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runType?: boolean
    status?: boolean
    resultChecksum?: boolean
    placedCount?: boolean
    unplacedCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
  }, ExtArgs["result"]["allocationRun"]>

  export type AllocationRunSelectScalar = {
    id?: boolean
    runType?: boolean
    status?: boolean
    resultChecksum?: boolean
    placedCount?: boolean
    unplacedCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
  }

  export type AllocationRunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "runType" | "status" | "resultChecksum" | "placedCount" | "unplacedCount" | "startedAt" | "completedAt", ExtArgs["result"]["allocationRun"]>

  export type $AllocationRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AllocationRun"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      runType: $Enums.AllocationRunType
      status: $Enums.AllocationRunStatus
      resultChecksum: string | null
      placedCount: number
      unplacedCount: number
      startedAt: Date
      completedAt: Date | null
    }, ExtArgs["result"]["allocationRun"]>
    composites: {}
  }

  type AllocationRunGetPayload<S extends boolean | null | undefined | AllocationRunDefaultArgs> = $Result.GetResult<Prisma.$AllocationRunPayload, S>

  type AllocationRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AllocationRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AllocationRunCountAggregateInputType | true
    }

  export interface AllocationRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AllocationRun'], meta: { name: 'AllocationRun' } }
    /**
     * Find zero or one AllocationRun that matches the filter.
     * @param {AllocationRunFindUniqueArgs} args - Arguments to find a AllocationRun
     * @example
     * // Get one AllocationRun
     * const allocationRun = await prisma.allocationRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AllocationRunFindUniqueArgs>(args: SelectSubset<T, AllocationRunFindUniqueArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AllocationRun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AllocationRunFindUniqueOrThrowArgs} args - Arguments to find a AllocationRun
     * @example
     * // Get one AllocationRun
     * const allocationRun = await prisma.allocationRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AllocationRunFindUniqueOrThrowArgs>(args: SelectSubset<T, AllocationRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AllocationRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunFindFirstArgs} args - Arguments to find a AllocationRun
     * @example
     * // Get one AllocationRun
     * const allocationRun = await prisma.allocationRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AllocationRunFindFirstArgs>(args?: SelectSubset<T, AllocationRunFindFirstArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AllocationRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunFindFirstOrThrowArgs} args - Arguments to find a AllocationRun
     * @example
     * // Get one AllocationRun
     * const allocationRun = await prisma.allocationRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AllocationRunFindFirstOrThrowArgs>(args?: SelectSubset<T, AllocationRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AllocationRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AllocationRuns
     * const allocationRuns = await prisma.allocationRun.findMany()
     * 
     * // Get first 10 AllocationRuns
     * const allocationRuns = await prisma.allocationRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const allocationRunWithIdOnly = await prisma.allocationRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AllocationRunFindManyArgs>(args?: SelectSubset<T, AllocationRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AllocationRun.
     * @param {AllocationRunCreateArgs} args - Arguments to create a AllocationRun.
     * @example
     * // Create one AllocationRun
     * const AllocationRun = await prisma.allocationRun.create({
     *   data: {
     *     // ... data to create a AllocationRun
     *   }
     * })
     * 
     */
    create<T extends AllocationRunCreateArgs>(args: SelectSubset<T, AllocationRunCreateArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AllocationRuns.
     * @param {AllocationRunCreateManyArgs} args - Arguments to create many AllocationRuns.
     * @example
     * // Create many AllocationRuns
     * const allocationRun = await prisma.allocationRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AllocationRunCreateManyArgs>(args?: SelectSubset<T, AllocationRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AllocationRuns and returns the data saved in the database.
     * @param {AllocationRunCreateManyAndReturnArgs} args - Arguments to create many AllocationRuns.
     * @example
     * // Create many AllocationRuns
     * const allocationRun = await prisma.allocationRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AllocationRuns and only return the `id`
     * const allocationRunWithIdOnly = await prisma.allocationRun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AllocationRunCreateManyAndReturnArgs>(args?: SelectSubset<T, AllocationRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AllocationRun.
     * @param {AllocationRunDeleteArgs} args - Arguments to delete one AllocationRun.
     * @example
     * // Delete one AllocationRun
     * const AllocationRun = await prisma.allocationRun.delete({
     *   where: {
     *     // ... filter to delete one AllocationRun
     *   }
     * })
     * 
     */
    delete<T extends AllocationRunDeleteArgs>(args: SelectSubset<T, AllocationRunDeleteArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AllocationRun.
     * @param {AllocationRunUpdateArgs} args - Arguments to update one AllocationRun.
     * @example
     * // Update one AllocationRun
     * const allocationRun = await prisma.allocationRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AllocationRunUpdateArgs>(args: SelectSubset<T, AllocationRunUpdateArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AllocationRuns.
     * @param {AllocationRunDeleteManyArgs} args - Arguments to filter AllocationRuns to delete.
     * @example
     * // Delete a few AllocationRuns
     * const { count } = await prisma.allocationRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AllocationRunDeleteManyArgs>(args?: SelectSubset<T, AllocationRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AllocationRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AllocationRuns
     * const allocationRun = await prisma.allocationRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AllocationRunUpdateManyArgs>(args: SelectSubset<T, AllocationRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AllocationRuns and returns the data updated in the database.
     * @param {AllocationRunUpdateManyAndReturnArgs} args - Arguments to update many AllocationRuns.
     * @example
     * // Update many AllocationRuns
     * const allocationRun = await prisma.allocationRun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AllocationRuns and only return the `id`
     * const allocationRunWithIdOnly = await prisma.allocationRun.updateManyAndReturn({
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
    updateManyAndReturn<T extends AllocationRunUpdateManyAndReturnArgs>(args: SelectSubset<T, AllocationRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AllocationRun.
     * @param {AllocationRunUpsertArgs} args - Arguments to update or create a AllocationRun.
     * @example
     * // Update or create a AllocationRun
     * const allocationRun = await prisma.allocationRun.upsert({
     *   create: {
     *     // ... data to create a AllocationRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AllocationRun we want to update
     *   }
     * })
     */
    upsert<T extends AllocationRunUpsertArgs>(args: SelectSubset<T, AllocationRunUpsertArgs<ExtArgs>>): Prisma__AllocationRunClient<$Result.GetResult<Prisma.$AllocationRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AllocationRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunCountArgs} args - Arguments to filter AllocationRuns to count.
     * @example
     * // Count the number of AllocationRuns
     * const count = await prisma.allocationRun.count({
     *   where: {
     *     // ... the filter for the AllocationRuns we want to count
     *   }
     * })
    **/
    count<T extends AllocationRunCountArgs>(
      args?: Subset<T, AllocationRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AllocationRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AllocationRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AllocationRunAggregateArgs>(args: Subset<T, AllocationRunAggregateArgs>): Prisma.PrismaPromise<GetAllocationRunAggregateType<T>>

    /**
     * Group by AllocationRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationRunGroupByArgs} args - Group by arguments.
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
      T extends AllocationRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AllocationRunGroupByArgs['orderBy'] }
        : { orderBy?: AllocationRunGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AllocationRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAllocationRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AllocationRun model
   */
  readonly fields: AllocationRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AllocationRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AllocationRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AllocationRun model
   */
  interface AllocationRunFieldRefs {
    readonly id: FieldRef<"AllocationRun", 'String'>
    readonly runType: FieldRef<"AllocationRun", 'AllocationRunType'>
    readonly status: FieldRef<"AllocationRun", 'AllocationRunStatus'>
    readonly resultChecksum: FieldRef<"AllocationRun", 'String'>
    readonly placedCount: FieldRef<"AllocationRun", 'Int'>
    readonly unplacedCount: FieldRef<"AllocationRun", 'Int'>
    readonly startedAt: FieldRef<"AllocationRun", 'DateTime'>
    readonly completedAt: FieldRef<"AllocationRun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AllocationRun findUnique
   */
  export type AllocationRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter, which AllocationRun to fetch.
     */
    where: AllocationRunWhereUniqueInput
  }

  /**
   * AllocationRun findUniqueOrThrow
   */
  export type AllocationRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter, which AllocationRun to fetch.
     */
    where: AllocationRunWhereUniqueInput
  }

  /**
   * AllocationRun findFirst
   */
  export type AllocationRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter, which AllocationRun to fetch.
     */
    where?: AllocationRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AllocationRuns to fetch.
     */
    orderBy?: AllocationRunOrderByWithRelationInput | AllocationRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AllocationRuns.
     */
    cursor?: AllocationRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AllocationRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AllocationRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AllocationRuns.
     */
    distinct?: AllocationRunScalarFieldEnum | AllocationRunScalarFieldEnum[]
  }

  /**
   * AllocationRun findFirstOrThrow
   */
  export type AllocationRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter, which AllocationRun to fetch.
     */
    where?: AllocationRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AllocationRuns to fetch.
     */
    orderBy?: AllocationRunOrderByWithRelationInput | AllocationRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AllocationRuns.
     */
    cursor?: AllocationRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AllocationRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AllocationRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AllocationRuns.
     */
    distinct?: AllocationRunScalarFieldEnum | AllocationRunScalarFieldEnum[]
  }

  /**
   * AllocationRun findMany
   */
  export type AllocationRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter, which AllocationRuns to fetch.
     */
    where?: AllocationRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AllocationRuns to fetch.
     */
    orderBy?: AllocationRunOrderByWithRelationInput | AllocationRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AllocationRuns.
     */
    cursor?: AllocationRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AllocationRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AllocationRuns.
     */
    skip?: number
    distinct?: AllocationRunScalarFieldEnum | AllocationRunScalarFieldEnum[]
  }

  /**
   * AllocationRun create
   */
  export type AllocationRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * The data needed to create a AllocationRun.
     */
    data: XOR<AllocationRunCreateInput, AllocationRunUncheckedCreateInput>
  }

  /**
   * AllocationRun createMany
   */
  export type AllocationRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AllocationRuns.
     */
    data: AllocationRunCreateManyInput | AllocationRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AllocationRun createManyAndReturn
   */
  export type AllocationRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * The data used to create many AllocationRuns.
     */
    data: AllocationRunCreateManyInput | AllocationRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AllocationRun update
   */
  export type AllocationRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * The data needed to update a AllocationRun.
     */
    data: XOR<AllocationRunUpdateInput, AllocationRunUncheckedUpdateInput>
    /**
     * Choose, which AllocationRun to update.
     */
    where: AllocationRunWhereUniqueInput
  }

  /**
   * AllocationRun updateMany
   */
  export type AllocationRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AllocationRuns.
     */
    data: XOR<AllocationRunUpdateManyMutationInput, AllocationRunUncheckedUpdateManyInput>
    /**
     * Filter which AllocationRuns to update
     */
    where?: AllocationRunWhereInput
    /**
     * Limit how many AllocationRuns to update.
     */
    limit?: number
  }

  /**
   * AllocationRun updateManyAndReturn
   */
  export type AllocationRunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * The data used to update AllocationRuns.
     */
    data: XOR<AllocationRunUpdateManyMutationInput, AllocationRunUncheckedUpdateManyInput>
    /**
     * Filter which AllocationRuns to update
     */
    where?: AllocationRunWhereInput
    /**
     * Limit how many AllocationRuns to update.
     */
    limit?: number
  }

  /**
   * AllocationRun upsert
   */
  export type AllocationRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * The filter to search for the AllocationRun to update in case it exists.
     */
    where: AllocationRunWhereUniqueInput
    /**
     * In case the AllocationRun found by the `where` argument doesn't exist, create a new AllocationRun with this data.
     */
    create: XOR<AllocationRunCreateInput, AllocationRunUncheckedCreateInput>
    /**
     * In case the AllocationRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AllocationRunUpdateInput, AllocationRunUncheckedUpdateInput>
  }

  /**
   * AllocationRun delete
   */
  export type AllocationRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
    /**
     * Filter which AllocationRun to delete.
     */
    where: AllocationRunWhereUniqueInput
  }

  /**
   * AllocationRun deleteMany
   */
  export type AllocationRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AllocationRuns to delete
     */
    where?: AllocationRunWhereInput
    /**
     * Limit how many AllocationRuns to delete.
     */
    limit?: number
  }

  /**
   * AllocationRun without action
   */
  export type AllocationRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AllocationRun
     */
    select?: AllocationRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AllocationRun
     */
    omit?: AllocationRunOmit<ExtArgs> | null
  }


  /**
   * Model SeatAssignment
   */

  export type AggregateSeatAssignment = {
    _count: SeatAssignmentCountAggregateOutputType | null
    _avg: SeatAssignmentAvgAggregateOutputType | null
    _sum: SeatAssignmentSumAggregateOutputType | null
    _min: SeatAssignmentMinAggregateOutputType | null
    _max: SeatAssignmentMaxAggregateOutputType | null
  }

  export type SeatAssignmentAvgAggregateOutputType = {
    seatNumber: number | null
  }

  export type SeatAssignmentSumAggregateOutputType = {
    seatNumber: number | null
  }

  export type SeatAssignmentMinAggregateOutputType = {
    id: string | null
    allocationRunId: string | null
    applicantId: string | null
    centreShiftId: string | null
    seatNumber: number | null
    isGroundFloor: boolean | null
    hasScribe: boolean | null
    status: $Enums.SeatAssignmentStatus | null
    assignedAt: Date | null
  }

  export type SeatAssignmentMaxAggregateOutputType = {
    id: string | null
    allocationRunId: string | null
    applicantId: string | null
    centreShiftId: string | null
    seatNumber: number | null
    isGroundFloor: boolean | null
    hasScribe: boolean | null
    status: $Enums.SeatAssignmentStatus | null
    assignedAt: Date | null
  }

  export type SeatAssignmentCountAggregateOutputType = {
    id: number
    allocationRunId: number
    applicantId: number
    centreShiftId: number
    seatNumber: number
    isGroundFloor: number
    hasScribe: number
    status: number
    assignedAt: number
    _all: number
  }


  export type SeatAssignmentAvgAggregateInputType = {
    seatNumber?: true
  }

  export type SeatAssignmentSumAggregateInputType = {
    seatNumber?: true
  }

  export type SeatAssignmentMinAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    centreShiftId?: true
    seatNumber?: true
    isGroundFloor?: true
    hasScribe?: true
    status?: true
    assignedAt?: true
  }

  export type SeatAssignmentMaxAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    centreShiftId?: true
    seatNumber?: true
    isGroundFloor?: true
    hasScribe?: true
    status?: true
    assignedAt?: true
  }

  export type SeatAssignmentCountAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    centreShiftId?: true
    seatNumber?: true
    isGroundFloor?: true
    hasScribe?: true
    status?: true
    assignedAt?: true
    _all?: true
  }

  export type SeatAssignmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeatAssignment to aggregate.
     */
    where?: SeatAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAssignments to fetch.
     */
    orderBy?: SeatAssignmentOrderByWithRelationInput | SeatAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SeatAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SeatAssignments
    **/
    _count?: true | SeatAssignmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SeatAssignmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SeatAssignmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SeatAssignmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SeatAssignmentMaxAggregateInputType
  }

  export type GetSeatAssignmentAggregateType<T extends SeatAssignmentAggregateArgs> = {
        [P in keyof T & keyof AggregateSeatAssignment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSeatAssignment[P]>
      : GetScalarType<T[P], AggregateSeatAssignment[P]>
  }




  export type SeatAssignmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeatAssignmentWhereInput
    orderBy?: SeatAssignmentOrderByWithAggregationInput | SeatAssignmentOrderByWithAggregationInput[]
    by: SeatAssignmentScalarFieldEnum[] | SeatAssignmentScalarFieldEnum
    having?: SeatAssignmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SeatAssignmentCountAggregateInputType | true
    _avg?: SeatAssignmentAvgAggregateInputType
    _sum?: SeatAssignmentSumAggregateInputType
    _min?: SeatAssignmentMinAggregateInputType
    _max?: SeatAssignmentMaxAggregateInputType
  }

  export type SeatAssignmentGroupByOutputType = {
    id: string
    allocationRunId: string
    applicantId: string
    centreShiftId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status: $Enums.SeatAssignmentStatus
    assignedAt: Date
    _count: SeatAssignmentCountAggregateOutputType | null
    _avg: SeatAssignmentAvgAggregateOutputType | null
    _sum: SeatAssignmentSumAggregateOutputType | null
    _min: SeatAssignmentMinAggregateOutputType | null
    _max: SeatAssignmentMaxAggregateOutputType | null
  }

  type GetSeatAssignmentGroupByPayload<T extends SeatAssignmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SeatAssignmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SeatAssignmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SeatAssignmentGroupByOutputType[P]>
            : GetScalarType<T[P], SeatAssignmentGroupByOutputType[P]>
        }
      >
    >


  export type SeatAssignmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    centreShiftId?: boolean
    seatNumber?: boolean
    isGroundFloor?: boolean
    hasScribe?: boolean
    status?: boolean
    assignedAt?: boolean
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAssignment"]>

  export type SeatAssignmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    centreShiftId?: boolean
    seatNumber?: boolean
    isGroundFloor?: boolean
    hasScribe?: boolean
    status?: boolean
    assignedAt?: boolean
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAssignment"]>

  export type SeatAssignmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    centreShiftId?: boolean
    seatNumber?: boolean
    isGroundFloor?: boolean
    hasScribe?: boolean
    status?: boolean
    assignedAt?: boolean
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAssignment"]>

  export type SeatAssignmentSelectScalar = {
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    centreShiftId?: boolean
    seatNumber?: boolean
    isGroundFloor?: boolean
    hasScribe?: boolean
    status?: boolean
    assignedAt?: boolean
  }

  export type SeatAssignmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "allocationRunId" | "applicantId" | "centreShiftId" | "seatNumber" | "isGroundFloor" | "hasScribe" | "status" | "assignedAt", ExtArgs["result"]["seatAssignment"]>
  export type SeatAssignmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }
  export type SeatAssignmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }
  export type SeatAssignmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centreShift?: boolean | CentreShiftDefaultArgs<ExtArgs>
  }

  export type $SeatAssignmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SeatAssignment"
    objects: {
      centreShift: Prisma.$CentreShiftPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      allocationRunId: string
      applicantId: string
      centreShiftId: string
      seatNumber: number
      isGroundFloor: boolean
      hasScribe: boolean
      status: $Enums.SeatAssignmentStatus
      assignedAt: Date
    }, ExtArgs["result"]["seatAssignment"]>
    composites: {}
  }

  type SeatAssignmentGetPayload<S extends boolean | null | undefined | SeatAssignmentDefaultArgs> = $Result.GetResult<Prisma.$SeatAssignmentPayload, S>

  type SeatAssignmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SeatAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SeatAssignmentCountAggregateInputType | true
    }

  export interface SeatAssignmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SeatAssignment'], meta: { name: 'SeatAssignment' } }
    /**
     * Find zero or one SeatAssignment that matches the filter.
     * @param {SeatAssignmentFindUniqueArgs} args - Arguments to find a SeatAssignment
     * @example
     * // Get one SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SeatAssignmentFindUniqueArgs>(args: SelectSubset<T, SeatAssignmentFindUniqueArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SeatAssignment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SeatAssignmentFindUniqueOrThrowArgs} args - Arguments to find a SeatAssignment
     * @example
     * // Get one SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SeatAssignmentFindUniqueOrThrowArgs>(args: SelectSubset<T, SeatAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SeatAssignment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentFindFirstArgs} args - Arguments to find a SeatAssignment
     * @example
     * // Get one SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SeatAssignmentFindFirstArgs>(args?: SelectSubset<T, SeatAssignmentFindFirstArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SeatAssignment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentFindFirstOrThrowArgs} args - Arguments to find a SeatAssignment
     * @example
     * // Get one SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SeatAssignmentFindFirstOrThrowArgs>(args?: SelectSubset<T, SeatAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SeatAssignments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SeatAssignments
     * const seatAssignments = await prisma.seatAssignment.findMany()
     * 
     * // Get first 10 SeatAssignments
     * const seatAssignments = await prisma.seatAssignment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const seatAssignmentWithIdOnly = await prisma.seatAssignment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SeatAssignmentFindManyArgs>(args?: SelectSubset<T, SeatAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SeatAssignment.
     * @param {SeatAssignmentCreateArgs} args - Arguments to create a SeatAssignment.
     * @example
     * // Create one SeatAssignment
     * const SeatAssignment = await prisma.seatAssignment.create({
     *   data: {
     *     // ... data to create a SeatAssignment
     *   }
     * })
     * 
     */
    create<T extends SeatAssignmentCreateArgs>(args: SelectSubset<T, SeatAssignmentCreateArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SeatAssignments.
     * @param {SeatAssignmentCreateManyArgs} args - Arguments to create many SeatAssignments.
     * @example
     * // Create many SeatAssignments
     * const seatAssignment = await prisma.seatAssignment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SeatAssignmentCreateManyArgs>(args?: SelectSubset<T, SeatAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SeatAssignments and returns the data saved in the database.
     * @param {SeatAssignmentCreateManyAndReturnArgs} args - Arguments to create many SeatAssignments.
     * @example
     * // Create many SeatAssignments
     * const seatAssignment = await prisma.seatAssignment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SeatAssignments and only return the `id`
     * const seatAssignmentWithIdOnly = await prisma.seatAssignment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SeatAssignmentCreateManyAndReturnArgs>(args?: SelectSubset<T, SeatAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SeatAssignment.
     * @param {SeatAssignmentDeleteArgs} args - Arguments to delete one SeatAssignment.
     * @example
     * // Delete one SeatAssignment
     * const SeatAssignment = await prisma.seatAssignment.delete({
     *   where: {
     *     // ... filter to delete one SeatAssignment
     *   }
     * })
     * 
     */
    delete<T extends SeatAssignmentDeleteArgs>(args: SelectSubset<T, SeatAssignmentDeleteArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SeatAssignment.
     * @param {SeatAssignmentUpdateArgs} args - Arguments to update one SeatAssignment.
     * @example
     * // Update one SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SeatAssignmentUpdateArgs>(args: SelectSubset<T, SeatAssignmentUpdateArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SeatAssignments.
     * @param {SeatAssignmentDeleteManyArgs} args - Arguments to filter SeatAssignments to delete.
     * @example
     * // Delete a few SeatAssignments
     * const { count } = await prisma.seatAssignment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SeatAssignmentDeleteManyArgs>(args?: SelectSubset<T, SeatAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeatAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SeatAssignments
     * const seatAssignment = await prisma.seatAssignment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SeatAssignmentUpdateManyArgs>(args: SelectSubset<T, SeatAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeatAssignments and returns the data updated in the database.
     * @param {SeatAssignmentUpdateManyAndReturnArgs} args - Arguments to update many SeatAssignments.
     * @example
     * // Update many SeatAssignments
     * const seatAssignment = await prisma.seatAssignment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SeatAssignments and only return the `id`
     * const seatAssignmentWithIdOnly = await prisma.seatAssignment.updateManyAndReturn({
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
    updateManyAndReturn<T extends SeatAssignmentUpdateManyAndReturnArgs>(args: SelectSubset<T, SeatAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SeatAssignment.
     * @param {SeatAssignmentUpsertArgs} args - Arguments to update or create a SeatAssignment.
     * @example
     * // Update or create a SeatAssignment
     * const seatAssignment = await prisma.seatAssignment.upsert({
     *   create: {
     *     // ... data to create a SeatAssignment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SeatAssignment we want to update
     *   }
     * })
     */
    upsert<T extends SeatAssignmentUpsertArgs>(args: SelectSubset<T, SeatAssignmentUpsertArgs<ExtArgs>>): Prisma__SeatAssignmentClient<$Result.GetResult<Prisma.$SeatAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SeatAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentCountArgs} args - Arguments to filter SeatAssignments to count.
     * @example
     * // Count the number of SeatAssignments
     * const count = await prisma.seatAssignment.count({
     *   where: {
     *     // ... the filter for the SeatAssignments we want to count
     *   }
     * })
    **/
    count<T extends SeatAssignmentCountArgs>(
      args?: Subset<T, SeatAssignmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SeatAssignmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SeatAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SeatAssignmentAggregateArgs>(args: Subset<T, SeatAssignmentAggregateArgs>): Prisma.PrismaPromise<GetSeatAssignmentAggregateType<T>>

    /**
     * Group by SeatAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAssignmentGroupByArgs} args - Group by arguments.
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
      T extends SeatAssignmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SeatAssignmentGroupByArgs['orderBy'] }
        : { orderBy?: SeatAssignmentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SeatAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeatAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SeatAssignment model
   */
  readonly fields: SeatAssignmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SeatAssignment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SeatAssignmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    centreShift<T extends CentreShiftDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CentreShiftDefaultArgs<ExtArgs>>): Prisma__CentreShiftClient<$Result.GetResult<Prisma.$CentreShiftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SeatAssignment model
   */
  interface SeatAssignmentFieldRefs {
    readonly id: FieldRef<"SeatAssignment", 'String'>
    readonly allocationRunId: FieldRef<"SeatAssignment", 'String'>
    readonly applicantId: FieldRef<"SeatAssignment", 'String'>
    readonly centreShiftId: FieldRef<"SeatAssignment", 'String'>
    readonly seatNumber: FieldRef<"SeatAssignment", 'Int'>
    readonly isGroundFloor: FieldRef<"SeatAssignment", 'Boolean'>
    readonly hasScribe: FieldRef<"SeatAssignment", 'Boolean'>
    readonly status: FieldRef<"SeatAssignment", 'SeatAssignmentStatus'>
    readonly assignedAt: FieldRef<"SeatAssignment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SeatAssignment findUnique
   */
  export type SeatAssignmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which SeatAssignment to fetch.
     */
    where: SeatAssignmentWhereUniqueInput
  }

  /**
   * SeatAssignment findUniqueOrThrow
   */
  export type SeatAssignmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which SeatAssignment to fetch.
     */
    where: SeatAssignmentWhereUniqueInput
  }

  /**
   * SeatAssignment findFirst
   */
  export type SeatAssignmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which SeatAssignment to fetch.
     */
    where?: SeatAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAssignments to fetch.
     */
    orderBy?: SeatAssignmentOrderByWithRelationInput | SeatAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeatAssignments.
     */
    cursor?: SeatAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeatAssignments.
     */
    distinct?: SeatAssignmentScalarFieldEnum | SeatAssignmentScalarFieldEnum[]
  }

  /**
   * SeatAssignment findFirstOrThrow
   */
  export type SeatAssignmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which SeatAssignment to fetch.
     */
    where?: SeatAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAssignments to fetch.
     */
    orderBy?: SeatAssignmentOrderByWithRelationInput | SeatAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeatAssignments.
     */
    cursor?: SeatAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeatAssignments.
     */
    distinct?: SeatAssignmentScalarFieldEnum | SeatAssignmentScalarFieldEnum[]
  }

  /**
   * SeatAssignment findMany
   */
  export type SeatAssignmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which SeatAssignments to fetch.
     */
    where?: SeatAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAssignments to fetch.
     */
    orderBy?: SeatAssignmentOrderByWithRelationInput | SeatAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SeatAssignments.
     */
    cursor?: SeatAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAssignments.
     */
    skip?: number
    distinct?: SeatAssignmentScalarFieldEnum | SeatAssignmentScalarFieldEnum[]
  }

  /**
   * SeatAssignment create
   */
  export type SeatAssignmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to create a SeatAssignment.
     */
    data: XOR<SeatAssignmentCreateInput, SeatAssignmentUncheckedCreateInput>
  }

  /**
   * SeatAssignment createMany
   */
  export type SeatAssignmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SeatAssignments.
     */
    data: SeatAssignmentCreateManyInput | SeatAssignmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SeatAssignment createManyAndReturn
   */
  export type SeatAssignmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * The data used to create many SeatAssignments.
     */
    data: SeatAssignmentCreateManyInput | SeatAssignmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeatAssignment update
   */
  export type SeatAssignmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to update a SeatAssignment.
     */
    data: XOR<SeatAssignmentUpdateInput, SeatAssignmentUncheckedUpdateInput>
    /**
     * Choose, which SeatAssignment to update.
     */
    where: SeatAssignmentWhereUniqueInput
  }

  /**
   * SeatAssignment updateMany
   */
  export type SeatAssignmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SeatAssignments.
     */
    data: XOR<SeatAssignmentUpdateManyMutationInput, SeatAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which SeatAssignments to update
     */
    where?: SeatAssignmentWhereInput
    /**
     * Limit how many SeatAssignments to update.
     */
    limit?: number
  }

  /**
   * SeatAssignment updateManyAndReturn
   */
  export type SeatAssignmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * The data used to update SeatAssignments.
     */
    data: XOR<SeatAssignmentUpdateManyMutationInput, SeatAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which SeatAssignments to update
     */
    where?: SeatAssignmentWhereInput
    /**
     * Limit how many SeatAssignments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeatAssignment upsert
   */
  export type SeatAssignmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * The filter to search for the SeatAssignment to update in case it exists.
     */
    where: SeatAssignmentWhereUniqueInput
    /**
     * In case the SeatAssignment found by the `where` argument doesn't exist, create a new SeatAssignment with this data.
     */
    create: XOR<SeatAssignmentCreateInput, SeatAssignmentUncheckedCreateInput>
    /**
     * In case the SeatAssignment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SeatAssignmentUpdateInput, SeatAssignmentUncheckedUpdateInput>
  }

  /**
   * SeatAssignment delete
   */
  export type SeatAssignmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
    /**
     * Filter which SeatAssignment to delete.
     */
    where: SeatAssignmentWhereUniqueInput
  }

  /**
   * SeatAssignment deleteMany
   */
  export type SeatAssignmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeatAssignments to delete
     */
    where?: SeatAssignmentWhereInput
    /**
     * Limit how many SeatAssignments to delete.
     */
    limit?: number
  }

  /**
   * SeatAssignment without action
   */
  export type SeatAssignmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAssignment
     */
    select?: SeatAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAssignment
     */
    omit?: SeatAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAssignmentInclude<ExtArgs> | null
  }


  /**
   * Model UnplacedAllocation
   */

  export type AggregateUnplacedAllocation = {
    _count: UnplacedAllocationCountAggregateOutputType | null
    _min: UnplacedAllocationMinAggregateOutputType | null
    _max: UnplacedAllocationMaxAggregateOutputType | null
  }

  export type UnplacedAllocationMinAggregateOutputType = {
    id: string | null
    allocationRunId: string | null
    applicantId: string | null
    reasonCode: string | null
    status: string | null
    createdAt: Date | null
  }

  export type UnplacedAllocationMaxAggregateOutputType = {
    id: string | null
    allocationRunId: string | null
    applicantId: string | null
    reasonCode: string | null
    status: string | null
    createdAt: Date | null
  }

  export type UnplacedAllocationCountAggregateOutputType = {
    id: number
    allocationRunId: number
    applicantId: number
    reasonCode: number
    status: number
    createdAt: number
    _all: number
  }


  export type UnplacedAllocationMinAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    reasonCode?: true
    status?: true
    createdAt?: true
  }

  export type UnplacedAllocationMaxAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    reasonCode?: true
    status?: true
    createdAt?: true
  }

  export type UnplacedAllocationCountAggregateInputType = {
    id?: true
    allocationRunId?: true
    applicantId?: true
    reasonCode?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type UnplacedAllocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UnplacedAllocation to aggregate.
     */
    where?: UnplacedAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UnplacedAllocations to fetch.
     */
    orderBy?: UnplacedAllocationOrderByWithRelationInput | UnplacedAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UnplacedAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UnplacedAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UnplacedAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UnplacedAllocations
    **/
    _count?: true | UnplacedAllocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UnplacedAllocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UnplacedAllocationMaxAggregateInputType
  }

  export type GetUnplacedAllocationAggregateType<T extends UnplacedAllocationAggregateArgs> = {
        [P in keyof T & keyof AggregateUnplacedAllocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUnplacedAllocation[P]>
      : GetScalarType<T[P], AggregateUnplacedAllocation[P]>
  }




  export type UnplacedAllocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UnplacedAllocationWhereInput
    orderBy?: UnplacedAllocationOrderByWithAggregationInput | UnplacedAllocationOrderByWithAggregationInput[]
    by: UnplacedAllocationScalarFieldEnum[] | UnplacedAllocationScalarFieldEnum
    having?: UnplacedAllocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UnplacedAllocationCountAggregateInputType | true
    _min?: UnplacedAllocationMinAggregateInputType
    _max?: UnplacedAllocationMaxAggregateInputType
  }

  export type UnplacedAllocationGroupByOutputType = {
    id: string
    allocationRunId: string
    applicantId: string
    reasonCode: string
    status: string
    createdAt: Date
    _count: UnplacedAllocationCountAggregateOutputType | null
    _min: UnplacedAllocationMinAggregateOutputType | null
    _max: UnplacedAllocationMaxAggregateOutputType | null
  }

  type GetUnplacedAllocationGroupByPayload<T extends UnplacedAllocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UnplacedAllocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UnplacedAllocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UnplacedAllocationGroupByOutputType[P]>
            : GetScalarType<T[P], UnplacedAllocationGroupByOutputType[P]>
        }
      >
    >


  export type UnplacedAllocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    reasonCode?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["unplacedAllocation"]>

  export type UnplacedAllocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    reasonCode?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["unplacedAllocation"]>

  export type UnplacedAllocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    reasonCode?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["unplacedAllocation"]>

  export type UnplacedAllocationSelectScalar = {
    id?: boolean
    allocationRunId?: boolean
    applicantId?: boolean
    reasonCode?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type UnplacedAllocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "allocationRunId" | "applicantId" | "reasonCode" | "status" | "createdAt", ExtArgs["result"]["unplacedAllocation"]>

  export type $UnplacedAllocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UnplacedAllocation"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      allocationRunId: string
      applicantId: string
      reasonCode: string
      status: string
      createdAt: Date
    }, ExtArgs["result"]["unplacedAllocation"]>
    composites: {}
  }

  type UnplacedAllocationGetPayload<S extends boolean | null | undefined | UnplacedAllocationDefaultArgs> = $Result.GetResult<Prisma.$UnplacedAllocationPayload, S>

  type UnplacedAllocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UnplacedAllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UnplacedAllocationCountAggregateInputType | true
    }

  export interface UnplacedAllocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UnplacedAllocation'], meta: { name: 'UnplacedAllocation' } }
    /**
     * Find zero or one UnplacedAllocation that matches the filter.
     * @param {UnplacedAllocationFindUniqueArgs} args - Arguments to find a UnplacedAllocation
     * @example
     * // Get one UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UnplacedAllocationFindUniqueArgs>(args: SelectSubset<T, UnplacedAllocationFindUniqueArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UnplacedAllocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UnplacedAllocationFindUniqueOrThrowArgs} args - Arguments to find a UnplacedAllocation
     * @example
     * // Get one UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UnplacedAllocationFindUniqueOrThrowArgs>(args: SelectSubset<T, UnplacedAllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UnplacedAllocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationFindFirstArgs} args - Arguments to find a UnplacedAllocation
     * @example
     * // Get one UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UnplacedAllocationFindFirstArgs>(args?: SelectSubset<T, UnplacedAllocationFindFirstArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UnplacedAllocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationFindFirstOrThrowArgs} args - Arguments to find a UnplacedAllocation
     * @example
     * // Get one UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UnplacedAllocationFindFirstOrThrowArgs>(args?: SelectSubset<T, UnplacedAllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UnplacedAllocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UnplacedAllocations
     * const unplacedAllocations = await prisma.unplacedAllocation.findMany()
     * 
     * // Get first 10 UnplacedAllocations
     * const unplacedAllocations = await prisma.unplacedAllocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const unplacedAllocationWithIdOnly = await prisma.unplacedAllocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UnplacedAllocationFindManyArgs>(args?: SelectSubset<T, UnplacedAllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UnplacedAllocation.
     * @param {UnplacedAllocationCreateArgs} args - Arguments to create a UnplacedAllocation.
     * @example
     * // Create one UnplacedAllocation
     * const UnplacedAllocation = await prisma.unplacedAllocation.create({
     *   data: {
     *     // ... data to create a UnplacedAllocation
     *   }
     * })
     * 
     */
    create<T extends UnplacedAllocationCreateArgs>(args: SelectSubset<T, UnplacedAllocationCreateArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UnplacedAllocations.
     * @param {UnplacedAllocationCreateManyArgs} args - Arguments to create many UnplacedAllocations.
     * @example
     * // Create many UnplacedAllocations
     * const unplacedAllocation = await prisma.unplacedAllocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UnplacedAllocationCreateManyArgs>(args?: SelectSubset<T, UnplacedAllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UnplacedAllocations and returns the data saved in the database.
     * @param {UnplacedAllocationCreateManyAndReturnArgs} args - Arguments to create many UnplacedAllocations.
     * @example
     * // Create many UnplacedAllocations
     * const unplacedAllocation = await prisma.unplacedAllocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UnplacedAllocations and only return the `id`
     * const unplacedAllocationWithIdOnly = await prisma.unplacedAllocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UnplacedAllocationCreateManyAndReturnArgs>(args?: SelectSubset<T, UnplacedAllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UnplacedAllocation.
     * @param {UnplacedAllocationDeleteArgs} args - Arguments to delete one UnplacedAllocation.
     * @example
     * // Delete one UnplacedAllocation
     * const UnplacedAllocation = await prisma.unplacedAllocation.delete({
     *   where: {
     *     // ... filter to delete one UnplacedAllocation
     *   }
     * })
     * 
     */
    delete<T extends UnplacedAllocationDeleteArgs>(args: SelectSubset<T, UnplacedAllocationDeleteArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UnplacedAllocation.
     * @param {UnplacedAllocationUpdateArgs} args - Arguments to update one UnplacedAllocation.
     * @example
     * // Update one UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UnplacedAllocationUpdateArgs>(args: SelectSubset<T, UnplacedAllocationUpdateArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UnplacedAllocations.
     * @param {UnplacedAllocationDeleteManyArgs} args - Arguments to filter UnplacedAllocations to delete.
     * @example
     * // Delete a few UnplacedAllocations
     * const { count } = await prisma.unplacedAllocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UnplacedAllocationDeleteManyArgs>(args?: SelectSubset<T, UnplacedAllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UnplacedAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UnplacedAllocations
     * const unplacedAllocation = await prisma.unplacedAllocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UnplacedAllocationUpdateManyArgs>(args: SelectSubset<T, UnplacedAllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UnplacedAllocations and returns the data updated in the database.
     * @param {UnplacedAllocationUpdateManyAndReturnArgs} args - Arguments to update many UnplacedAllocations.
     * @example
     * // Update many UnplacedAllocations
     * const unplacedAllocation = await prisma.unplacedAllocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UnplacedAllocations and only return the `id`
     * const unplacedAllocationWithIdOnly = await prisma.unplacedAllocation.updateManyAndReturn({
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
    updateManyAndReturn<T extends UnplacedAllocationUpdateManyAndReturnArgs>(args: SelectSubset<T, UnplacedAllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UnplacedAllocation.
     * @param {UnplacedAllocationUpsertArgs} args - Arguments to update or create a UnplacedAllocation.
     * @example
     * // Update or create a UnplacedAllocation
     * const unplacedAllocation = await prisma.unplacedAllocation.upsert({
     *   create: {
     *     // ... data to create a UnplacedAllocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UnplacedAllocation we want to update
     *   }
     * })
     */
    upsert<T extends UnplacedAllocationUpsertArgs>(args: SelectSubset<T, UnplacedAllocationUpsertArgs<ExtArgs>>): Prisma__UnplacedAllocationClient<$Result.GetResult<Prisma.$UnplacedAllocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UnplacedAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationCountArgs} args - Arguments to filter UnplacedAllocations to count.
     * @example
     * // Count the number of UnplacedAllocations
     * const count = await prisma.unplacedAllocation.count({
     *   where: {
     *     // ... the filter for the UnplacedAllocations we want to count
     *   }
     * })
    **/
    count<T extends UnplacedAllocationCountArgs>(
      args?: Subset<T, UnplacedAllocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UnplacedAllocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UnplacedAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UnplacedAllocationAggregateArgs>(args: Subset<T, UnplacedAllocationAggregateArgs>): Prisma.PrismaPromise<GetUnplacedAllocationAggregateType<T>>

    /**
     * Group by UnplacedAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UnplacedAllocationGroupByArgs} args - Group by arguments.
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
      T extends UnplacedAllocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UnplacedAllocationGroupByArgs['orderBy'] }
        : { orderBy?: UnplacedAllocationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UnplacedAllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUnplacedAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UnplacedAllocation model
   */
  readonly fields: UnplacedAllocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UnplacedAllocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UnplacedAllocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the UnplacedAllocation model
   */
  interface UnplacedAllocationFieldRefs {
    readonly id: FieldRef<"UnplacedAllocation", 'String'>
    readonly allocationRunId: FieldRef<"UnplacedAllocation", 'String'>
    readonly applicantId: FieldRef<"UnplacedAllocation", 'String'>
    readonly reasonCode: FieldRef<"UnplacedAllocation", 'String'>
    readonly status: FieldRef<"UnplacedAllocation", 'String'>
    readonly createdAt: FieldRef<"UnplacedAllocation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UnplacedAllocation findUnique
   */
  export type UnplacedAllocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter, which UnplacedAllocation to fetch.
     */
    where: UnplacedAllocationWhereUniqueInput
  }

  /**
   * UnplacedAllocation findUniqueOrThrow
   */
  export type UnplacedAllocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter, which UnplacedAllocation to fetch.
     */
    where: UnplacedAllocationWhereUniqueInput
  }

  /**
   * UnplacedAllocation findFirst
   */
  export type UnplacedAllocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter, which UnplacedAllocation to fetch.
     */
    where?: UnplacedAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UnplacedAllocations to fetch.
     */
    orderBy?: UnplacedAllocationOrderByWithRelationInput | UnplacedAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UnplacedAllocations.
     */
    cursor?: UnplacedAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UnplacedAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UnplacedAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UnplacedAllocations.
     */
    distinct?: UnplacedAllocationScalarFieldEnum | UnplacedAllocationScalarFieldEnum[]
  }

  /**
   * UnplacedAllocation findFirstOrThrow
   */
  export type UnplacedAllocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter, which UnplacedAllocation to fetch.
     */
    where?: UnplacedAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UnplacedAllocations to fetch.
     */
    orderBy?: UnplacedAllocationOrderByWithRelationInput | UnplacedAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UnplacedAllocations.
     */
    cursor?: UnplacedAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UnplacedAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UnplacedAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UnplacedAllocations.
     */
    distinct?: UnplacedAllocationScalarFieldEnum | UnplacedAllocationScalarFieldEnum[]
  }

  /**
   * UnplacedAllocation findMany
   */
  export type UnplacedAllocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter, which UnplacedAllocations to fetch.
     */
    where?: UnplacedAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UnplacedAllocations to fetch.
     */
    orderBy?: UnplacedAllocationOrderByWithRelationInput | UnplacedAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UnplacedAllocations.
     */
    cursor?: UnplacedAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UnplacedAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UnplacedAllocations.
     */
    skip?: number
    distinct?: UnplacedAllocationScalarFieldEnum | UnplacedAllocationScalarFieldEnum[]
  }

  /**
   * UnplacedAllocation create
   */
  export type UnplacedAllocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * The data needed to create a UnplacedAllocation.
     */
    data: XOR<UnplacedAllocationCreateInput, UnplacedAllocationUncheckedCreateInput>
  }

  /**
   * UnplacedAllocation createMany
   */
  export type UnplacedAllocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UnplacedAllocations.
     */
    data: UnplacedAllocationCreateManyInput | UnplacedAllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UnplacedAllocation createManyAndReturn
   */
  export type UnplacedAllocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * The data used to create many UnplacedAllocations.
     */
    data: UnplacedAllocationCreateManyInput | UnplacedAllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UnplacedAllocation update
   */
  export type UnplacedAllocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * The data needed to update a UnplacedAllocation.
     */
    data: XOR<UnplacedAllocationUpdateInput, UnplacedAllocationUncheckedUpdateInput>
    /**
     * Choose, which UnplacedAllocation to update.
     */
    where: UnplacedAllocationWhereUniqueInput
  }

  /**
   * UnplacedAllocation updateMany
   */
  export type UnplacedAllocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UnplacedAllocations.
     */
    data: XOR<UnplacedAllocationUpdateManyMutationInput, UnplacedAllocationUncheckedUpdateManyInput>
    /**
     * Filter which UnplacedAllocations to update
     */
    where?: UnplacedAllocationWhereInput
    /**
     * Limit how many UnplacedAllocations to update.
     */
    limit?: number
  }

  /**
   * UnplacedAllocation updateManyAndReturn
   */
  export type UnplacedAllocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * The data used to update UnplacedAllocations.
     */
    data: XOR<UnplacedAllocationUpdateManyMutationInput, UnplacedAllocationUncheckedUpdateManyInput>
    /**
     * Filter which UnplacedAllocations to update
     */
    where?: UnplacedAllocationWhereInput
    /**
     * Limit how many UnplacedAllocations to update.
     */
    limit?: number
  }

  /**
   * UnplacedAllocation upsert
   */
  export type UnplacedAllocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * The filter to search for the UnplacedAllocation to update in case it exists.
     */
    where: UnplacedAllocationWhereUniqueInput
    /**
     * In case the UnplacedAllocation found by the `where` argument doesn't exist, create a new UnplacedAllocation with this data.
     */
    create: XOR<UnplacedAllocationCreateInput, UnplacedAllocationUncheckedCreateInput>
    /**
     * In case the UnplacedAllocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UnplacedAllocationUpdateInput, UnplacedAllocationUncheckedUpdateInput>
  }

  /**
   * UnplacedAllocation delete
   */
  export type UnplacedAllocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
    /**
     * Filter which UnplacedAllocation to delete.
     */
    where: UnplacedAllocationWhereUniqueInput
  }

  /**
   * UnplacedAllocation deleteMany
   */
  export type UnplacedAllocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UnplacedAllocations to delete
     */
    where?: UnplacedAllocationWhereInput
    /**
     * Limit how many UnplacedAllocations to delete.
     */
    limit?: number
  }

  /**
   * UnplacedAllocation without action
   */
  export type UnplacedAllocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UnplacedAllocation
     */
    select?: UnplacedAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UnplacedAllocation
     */
    omit?: UnplacedAllocationOmit<ExtArgs> | null
  }


  /**
   * Model AdmitCard
   */

  export type AggregateAdmitCard = {
    _count: AdmitCardCountAggregateOutputType | null
    _avg: AdmitCardAvgAggregateOutputType | null
    _sum: AdmitCardSumAggregateOutputType | null
    _min: AdmitCardMinAggregateOutputType | null
    _max: AdmitCardMaxAggregateOutputType | null
  }

  export type AdmitCardAvgAggregateOutputType = {
    activeVersion: number | null
  }

  export type AdmitCardSumAggregateOutputType = {
    activeVersion: number | null
  }

  export type AdmitCardMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    activeVersion: number | null
    status: $Enums.AdmitCardStatus | null
    currentObjectKey: string | null
    updatedAt: Date | null
  }

  export type AdmitCardMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    activeVersion: number | null
    status: $Enums.AdmitCardStatus | null
    currentObjectKey: string | null
    updatedAt: Date | null
  }

  export type AdmitCardCountAggregateOutputType = {
    id: number
    applicantId: number
    activeVersion: number
    status: number
    currentObjectKey: number
    updatedAt: number
    _all: number
  }


  export type AdmitCardAvgAggregateInputType = {
    activeVersion?: true
  }

  export type AdmitCardSumAggregateInputType = {
    activeVersion?: true
  }

  export type AdmitCardMinAggregateInputType = {
    id?: true
    applicantId?: true
    activeVersion?: true
    status?: true
    currentObjectKey?: true
    updatedAt?: true
  }

  export type AdmitCardMaxAggregateInputType = {
    id?: true
    applicantId?: true
    activeVersion?: true
    status?: true
    currentObjectKey?: true
    updatedAt?: true
  }

  export type AdmitCardCountAggregateInputType = {
    id?: true
    applicantId?: true
    activeVersion?: true
    status?: true
    currentObjectKey?: true
    updatedAt?: true
    _all?: true
  }

  export type AdmitCardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCard to aggregate.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdmitCards
    **/
    _count?: true | AdmitCardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdmitCardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdmitCardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdmitCardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdmitCardMaxAggregateInputType
  }

  export type GetAdmitCardAggregateType<T extends AdmitCardAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmitCard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmitCard[P]>
      : GetScalarType<T[P], AggregateAdmitCard[P]>
  }




  export type AdmitCardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdmitCardWhereInput
    orderBy?: AdmitCardOrderByWithAggregationInput | AdmitCardOrderByWithAggregationInput[]
    by: AdmitCardScalarFieldEnum[] | AdmitCardScalarFieldEnum
    having?: AdmitCardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdmitCardCountAggregateInputType | true
    _avg?: AdmitCardAvgAggregateInputType
    _sum?: AdmitCardSumAggregateInputType
    _min?: AdmitCardMinAggregateInputType
    _max?: AdmitCardMaxAggregateInputType
  }

  export type AdmitCardGroupByOutputType = {
    id: string
    applicantId: string
    activeVersion: number
    status: $Enums.AdmitCardStatus
    currentObjectKey: string | null
    updatedAt: Date
    _count: AdmitCardCountAggregateOutputType | null
    _avg: AdmitCardAvgAggregateOutputType | null
    _sum: AdmitCardSumAggregateOutputType | null
    _min: AdmitCardMinAggregateOutputType | null
    _max: AdmitCardMaxAggregateOutputType | null
  }

  type GetAdmitCardGroupByPayload<T extends AdmitCardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdmitCardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdmitCardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdmitCardGroupByOutputType[P]>
            : GetScalarType<T[P], AdmitCardGroupByOutputType[P]>
        }
      >
    >


  export type AdmitCardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    activeVersion?: boolean
    status?: boolean
    currentObjectKey?: boolean
    updatedAt?: boolean
    versions?: boolean | AdmitCard$versionsArgs<ExtArgs>
    _count?: boolean | AdmitCardCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    activeVersion?: boolean
    status?: boolean
    currentObjectKey?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    activeVersion?: boolean
    status?: boolean
    currentObjectKey?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectScalar = {
    id?: boolean
    applicantId?: boolean
    activeVersion?: boolean
    status?: boolean
    currentObjectKey?: boolean
    updatedAt?: boolean
  }

  export type AdmitCardOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "activeVersion" | "status" | "currentObjectKey" | "updatedAt", ExtArgs["result"]["admitCard"]>
  export type AdmitCardInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    versions?: boolean | AdmitCard$versionsArgs<ExtArgs>
    _count?: boolean | AdmitCardCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AdmitCardIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AdmitCardIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AdmitCardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdmitCard"
    objects: {
      versions: Prisma.$AdmitCardVersionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      activeVersion: number
      status: $Enums.AdmitCardStatus
      currentObjectKey: string | null
      updatedAt: Date
    }, ExtArgs["result"]["admitCard"]>
    composites: {}
  }

  type AdmitCardGetPayload<S extends boolean | null | undefined | AdmitCardDefaultArgs> = $Result.GetResult<Prisma.$AdmitCardPayload, S>

  type AdmitCardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdmitCardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdmitCardCountAggregateInputType | true
    }

  export interface AdmitCardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdmitCard'], meta: { name: 'AdmitCard' } }
    /**
     * Find zero or one AdmitCard that matches the filter.
     * @param {AdmitCardFindUniqueArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdmitCardFindUniqueArgs>(args: SelectSubset<T, AdmitCardFindUniqueArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AdmitCard that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdmitCardFindUniqueOrThrowArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdmitCardFindUniqueOrThrowArgs>(args: SelectSubset<T, AdmitCardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdmitCard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindFirstArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdmitCardFindFirstArgs>(args?: SelectSubset<T, AdmitCardFindFirstArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdmitCard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindFirstOrThrowArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdmitCardFindFirstOrThrowArgs>(args?: SelectSubset<T, AdmitCardFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AdmitCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdmitCards
     * const admitCards = await prisma.admitCard.findMany()
     * 
     * // Get first 10 AdmitCards
     * const admitCards = await prisma.admitCard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdmitCardFindManyArgs>(args?: SelectSubset<T, AdmitCardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AdmitCard.
     * @param {AdmitCardCreateArgs} args - Arguments to create a AdmitCard.
     * @example
     * // Create one AdmitCard
     * const AdmitCard = await prisma.admitCard.create({
     *   data: {
     *     // ... data to create a AdmitCard
     *   }
     * })
     * 
     */
    create<T extends AdmitCardCreateArgs>(args: SelectSubset<T, AdmitCardCreateArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AdmitCards.
     * @param {AdmitCardCreateManyArgs} args - Arguments to create many AdmitCards.
     * @example
     * // Create many AdmitCards
     * const admitCard = await prisma.admitCard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdmitCardCreateManyArgs>(args?: SelectSubset<T, AdmitCardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdmitCards and returns the data saved in the database.
     * @param {AdmitCardCreateManyAndReturnArgs} args - Arguments to create many AdmitCards.
     * @example
     * // Create many AdmitCards
     * const admitCard = await prisma.admitCard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdmitCards and only return the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdmitCardCreateManyAndReturnArgs>(args?: SelectSubset<T, AdmitCardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AdmitCard.
     * @param {AdmitCardDeleteArgs} args - Arguments to delete one AdmitCard.
     * @example
     * // Delete one AdmitCard
     * const AdmitCard = await prisma.admitCard.delete({
     *   where: {
     *     // ... filter to delete one AdmitCard
     *   }
     * })
     * 
     */
    delete<T extends AdmitCardDeleteArgs>(args: SelectSubset<T, AdmitCardDeleteArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AdmitCard.
     * @param {AdmitCardUpdateArgs} args - Arguments to update one AdmitCard.
     * @example
     * // Update one AdmitCard
     * const admitCard = await prisma.admitCard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdmitCardUpdateArgs>(args: SelectSubset<T, AdmitCardUpdateArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AdmitCards.
     * @param {AdmitCardDeleteManyArgs} args - Arguments to filter AdmitCards to delete.
     * @example
     * // Delete a few AdmitCards
     * const { count } = await prisma.admitCard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdmitCardDeleteManyArgs>(args?: SelectSubset<T, AdmitCardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdmitCards
     * const admitCard = await prisma.admitCard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdmitCardUpdateManyArgs>(args: SelectSubset<T, AdmitCardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCards and returns the data updated in the database.
     * @param {AdmitCardUpdateManyAndReturnArgs} args - Arguments to update many AdmitCards.
     * @example
     * // Update many AdmitCards
     * const admitCard = await prisma.admitCard.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AdmitCards and only return the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.updateManyAndReturn({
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
    updateManyAndReturn<T extends AdmitCardUpdateManyAndReturnArgs>(args: SelectSubset<T, AdmitCardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AdmitCard.
     * @param {AdmitCardUpsertArgs} args - Arguments to update or create a AdmitCard.
     * @example
     * // Update or create a AdmitCard
     * const admitCard = await prisma.admitCard.upsert({
     *   create: {
     *     // ... data to create a AdmitCard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdmitCard we want to update
     *   }
     * })
     */
    upsert<T extends AdmitCardUpsertArgs>(args: SelectSubset<T, AdmitCardUpsertArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AdmitCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardCountArgs} args - Arguments to filter AdmitCards to count.
     * @example
     * // Count the number of AdmitCards
     * const count = await prisma.admitCard.count({
     *   where: {
     *     // ... the filter for the AdmitCards we want to count
     *   }
     * })
    **/
    count<T extends AdmitCardCountArgs>(
      args?: Subset<T, AdmitCardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdmitCardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdmitCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdmitCardAggregateArgs>(args: Subset<T, AdmitCardAggregateArgs>): Prisma.PrismaPromise<GetAdmitCardAggregateType<T>>

    /**
     * Group by AdmitCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardGroupByArgs} args - Group by arguments.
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
      T extends AdmitCardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdmitCardGroupByArgs['orderBy'] }
        : { orderBy?: AdmitCardGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdmitCardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdmitCardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdmitCard model
   */
  readonly fields: AdmitCardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdmitCard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdmitCardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    versions<T extends AdmitCard$versionsArgs<ExtArgs> = {}>(args?: Subset<T, AdmitCard$versionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the AdmitCard model
   */
  interface AdmitCardFieldRefs {
    readonly id: FieldRef<"AdmitCard", 'String'>
    readonly applicantId: FieldRef<"AdmitCard", 'String'>
    readonly activeVersion: FieldRef<"AdmitCard", 'Int'>
    readonly status: FieldRef<"AdmitCard", 'AdmitCardStatus'>
    readonly currentObjectKey: FieldRef<"AdmitCard", 'String'>
    readonly updatedAt: FieldRef<"AdmitCard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AdmitCard findUnique
   */
  export type AdmitCardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard findUniqueOrThrow
   */
  export type AdmitCardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard findFirst
   */
  export type AdmitCardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCards.
     */
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard findFirstOrThrow
   */
  export type AdmitCardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCards.
     */
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard findMany
   */
  export type AdmitCardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCards to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard create
   */
  export type AdmitCardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * The data needed to create a AdmitCard.
     */
    data: XOR<AdmitCardCreateInput, AdmitCardUncheckedCreateInput>
  }

  /**
   * AdmitCard createMany
   */
  export type AdmitCardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdmitCards.
     */
    data: AdmitCardCreateManyInput | AdmitCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdmitCard createManyAndReturn
   */
  export type AdmitCardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data used to create many AdmitCards.
     */
    data: AdmitCardCreateManyInput | AdmitCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdmitCard update
   */
  export type AdmitCardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * The data needed to update a AdmitCard.
     */
    data: XOR<AdmitCardUpdateInput, AdmitCardUncheckedUpdateInput>
    /**
     * Choose, which AdmitCard to update.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard updateMany
   */
  export type AdmitCardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdmitCards.
     */
    data: XOR<AdmitCardUpdateManyMutationInput, AdmitCardUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCards to update
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to update.
     */
    limit?: number
  }

  /**
   * AdmitCard updateManyAndReturn
   */
  export type AdmitCardUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data used to update AdmitCards.
     */
    data: XOR<AdmitCardUpdateManyMutationInput, AdmitCardUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCards to update
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to update.
     */
    limit?: number
  }

  /**
   * AdmitCard upsert
   */
  export type AdmitCardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * The filter to search for the AdmitCard to update in case it exists.
     */
    where: AdmitCardWhereUniqueInput
    /**
     * In case the AdmitCard found by the `where` argument doesn't exist, create a new AdmitCard with this data.
     */
    create: XOR<AdmitCardCreateInput, AdmitCardUncheckedCreateInput>
    /**
     * In case the AdmitCard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdmitCardUpdateInput, AdmitCardUncheckedUpdateInput>
  }

  /**
   * AdmitCard delete
   */
  export type AdmitCardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
    /**
     * Filter which AdmitCard to delete.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard deleteMany
   */
  export type AdmitCardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCards to delete
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to delete.
     */
    limit?: number
  }

  /**
   * AdmitCard.versions
   */
  export type AdmitCard$versionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    where?: AdmitCardVersionWhereInput
    orderBy?: AdmitCardVersionOrderByWithRelationInput | AdmitCardVersionOrderByWithRelationInput[]
    cursor?: AdmitCardVersionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AdmitCardVersionScalarFieldEnum | AdmitCardVersionScalarFieldEnum[]
  }

  /**
   * AdmitCard without action
   */
  export type AdmitCardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardInclude<ExtArgs> | null
  }


  /**
   * Model AdmitCardVersion
   */

  export type AggregateAdmitCardVersion = {
    _count: AdmitCardVersionCountAggregateOutputType | null
    _avg: AdmitCardVersionAvgAggregateOutputType | null
    _sum: AdmitCardVersionSumAggregateOutputType | null
    _min: AdmitCardVersionMinAggregateOutputType | null
    _max: AdmitCardVersionMaxAggregateOutputType | null
  }

  export type AdmitCardVersionAvgAggregateOutputType = {
    versionNo: number | null
  }

  export type AdmitCardVersionSumAggregateOutputType = {
    versionNo: number | null
  }

  export type AdmitCardVersionMinAggregateOutputType = {
    id: string | null
    admitCardId: string | null
    applicantId: string | null
    versionNo: number | null
    seatAssignmentId: string | null
    photoSha256: string | null
    qrTokenJti: string | null
    objectKey: string | null
    status: $Enums.AdmitCardVersionStatus | null
    createdAt: Date | null
  }

  export type AdmitCardVersionMaxAggregateOutputType = {
    id: string | null
    admitCardId: string | null
    applicantId: string | null
    versionNo: number | null
    seatAssignmentId: string | null
    photoSha256: string | null
    qrTokenJti: string | null
    objectKey: string | null
    status: $Enums.AdmitCardVersionStatus | null
    createdAt: Date | null
  }

  export type AdmitCardVersionCountAggregateOutputType = {
    id: number
    admitCardId: number
    applicantId: number
    versionNo: number
    seatAssignmentId: number
    photoSha256: number
    qrTokenJti: number
    objectKey: number
    status: number
    createdAt: number
    _all: number
  }


  export type AdmitCardVersionAvgAggregateInputType = {
    versionNo?: true
  }

  export type AdmitCardVersionSumAggregateInputType = {
    versionNo?: true
  }

  export type AdmitCardVersionMinAggregateInputType = {
    id?: true
    admitCardId?: true
    applicantId?: true
    versionNo?: true
    seatAssignmentId?: true
    photoSha256?: true
    qrTokenJti?: true
    objectKey?: true
    status?: true
    createdAt?: true
  }

  export type AdmitCardVersionMaxAggregateInputType = {
    id?: true
    admitCardId?: true
    applicantId?: true
    versionNo?: true
    seatAssignmentId?: true
    photoSha256?: true
    qrTokenJti?: true
    objectKey?: true
    status?: true
    createdAt?: true
  }

  export type AdmitCardVersionCountAggregateInputType = {
    id?: true
    admitCardId?: true
    applicantId?: true
    versionNo?: true
    seatAssignmentId?: true
    photoSha256?: true
    qrTokenJti?: true
    objectKey?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type AdmitCardVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCardVersion to aggregate.
     */
    where?: AdmitCardVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCardVersions to fetch.
     */
    orderBy?: AdmitCardVersionOrderByWithRelationInput | AdmitCardVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdmitCardVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCardVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCardVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdmitCardVersions
    **/
    _count?: true | AdmitCardVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdmitCardVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdmitCardVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdmitCardVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdmitCardVersionMaxAggregateInputType
  }

  export type GetAdmitCardVersionAggregateType<T extends AdmitCardVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmitCardVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmitCardVersion[P]>
      : GetScalarType<T[P], AggregateAdmitCardVersion[P]>
  }




  export type AdmitCardVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdmitCardVersionWhereInput
    orderBy?: AdmitCardVersionOrderByWithAggregationInput | AdmitCardVersionOrderByWithAggregationInput[]
    by: AdmitCardVersionScalarFieldEnum[] | AdmitCardVersionScalarFieldEnum
    having?: AdmitCardVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdmitCardVersionCountAggregateInputType | true
    _avg?: AdmitCardVersionAvgAggregateInputType
    _sum?: AdmitCardVersionSumAggregateInputType
    _min?: AdmitCardVersionMinAggregateInputType
    _max?: AdmitCardVersionMaxAggregateInputType
  }

  export type AdmitCardVersionGroupByOutputType = {
    id: string
    admitCardId: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status: $Enums.AdmitCardVersionStatus
    createdAt: Date
    _count: AdmitCardVersionCountAggregateOutputType | null
    _avg: AdmitCardVersionAvgAggregateOutputType | null
    _sum: AdmitCardVersionSumAggregateOutputType | null
    _min: AdmitCardVersionMinAggregateOutputType | null
    _max: AdmitCardVersionMaxAggregateOutputType | null
  }

  type GetAdmitCardVersionGroupByPayload<T extends AdmitCardVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdmitCardVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdmitCardVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdmitCardVersionGroupByOutputType[P]>
            : GetScalarType<T[P], AdmitCardVersionGroupByOutputType[P]>
        }
      >
    >


  export type AdmitCardVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    admitCardId?: boolean
    applicantId?: boolean
    versionNo?: boolean
    seatAssignmentId?: boolean
    photoSha256?: boolean
    qrTokenJti?: boolean
    objectKey?: boolean
    status?: boolean
    createdAt?: boolean
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admitCardVersion"]>

  export type AdmitCardVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    admitCardId?: boolean
    applicantId?: boolean
    versionNo?: boolean
    seatAssignmentId?: boolean
    photoSha256?: boolean
    qrTokenJti?: boolean
    objectKey?: boolean
    status?: boolean
    createdAt?: boolean
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admitCardVersion"]>

  export type AdmitCardVersionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    admitCardId?: boolean
    applicantId?: boolean
    versionNo?: boolean
    seatAssignmentId?: boolean
    photoSha256?: boolean
    qrTokenJti?: boolean
    objectKey?: boolean
    status?: boolean
    createdAt?: boolean
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admitCardVersion"]>

  export type AdmitCardVersionSelectScalar = {
    id?: boolean
    admitCardId?: boolean
    applicantId?: boolean
    versionNo?: boolean
    seatAssignmentId?: boolean
    photoSha256?: boolean
    qrTokenJti?: boolean
    objectKey?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type AdmitCardVersionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "admitCardId" | "applicantId" | "versionNo" | "seatAssignmentId" | "photoSha256" | "qrTokenJti" | "objectKey" | "status" | "createdAt", ExtArgs["result"]["admitCardVersion"]>
  export type AdmitCardVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }
  export type AdmitCardVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }
  export type AdmitCardVersionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    admitCard?: boolean | AdmitCardDefaultArgs<ExtArgs>
  }

  export type $AdmitCardVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdmitCardVersion"
    objects: {
      admitCard: Prisma.$AdmitCardPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      admitCardId: string
      applicantId: string
      versionNo: number
      seatAssignmentId: string
      photoSha256: string
      qrTokenJti: string
      objectKey: string
      status: $Enums.AdmitCardVersionStatus
      createdAt: Date
    }, ExtArgs["result"]["admitCardVersion"]>
    composites: {}
  }

  type AdmitCardVersionGetPayload<S extends boolean | null | undefined | AdmitCardVersionDefaultArgs> = $Result.GetResult<Prisma.$AdmitCardVersionPayload, S>

  type AdmitCardVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdmitCardVersionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdmitCardVersionCountAggregateInputType | true
    }

  export interface AdmitCardVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdmitCardVersion'], meta: { name: 'AdmitCardVersion' } }
    /**
     * Find zero or one AdmitCardVersion that matches the filter.
     * @param {AdmitCardVersionFindUniqueArgs} args - Arguments to find a AdmitCardVersion
     * @example
     * // Get one AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdmitCardVersionFindUniqueArgs>(args: SelectSubset<T, AdmitCardVersionFindUniqueArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AdmitCardVersion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdmitCardVersionFindUniqueOrThrowArgs} args - Arguments to find a AdmitCardVersion
     * @example
     * // Get one AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdmitCardVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, AdmitCardVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdmitCardVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionFindFirstArgs} args - Arguments to find a AdmitCardVersion
     * @example
     * // Get one AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdmitCardVersionFindFirstArgs>(args?: SelectSubset<T, AdmitCardVersionFindFirstArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AdmitCardVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionFindFirstOrThrowArgs} args - Arguments to find a AdmitCardVersion
     * @example
     * // Get one AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdmitCardVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, AdmitCardVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AdmitCardVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdmitCardVersions
     * const admitCardVersions = await prisma.admitCardVersion.findMany()
     * 
     * // Get first 10 AdmitCardVersions
     * const admitCardVersions = await prisma.admitCardVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const admitCardVersionWithIdOnly = await prisma.admitCardVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdmitCardVersionFindManyArgs>(args?: SelectSubset<T, AdmitCardVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AdmitCardVersion.
     * @param {AdmitCardVersionCreateArgs} args - Arguments to create a AdmitCardVersion.
     * @example
     * // Create one AdmitCardVersion
     * const AdmitCardVersion = await prisma.admitCardVersion.create({
     *   data: {
     *     // ... data to create a AdmitCardVersion
     *   }
     * })
     * 
     */
    create<T extends AdmitCardVersionCreateArgs>(args: SelectSubset<T, AdmitCardVersionCreateArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AdmitCardVersions.
     * @param {AdmitCardVersionCreateManyArgs} args - Arguments to create many AdmitCardVersions.
     * @example
     * // Create many AdmitCardVersions
     * const admitCardVersion = await prisma.admitCardVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdmitCardVersionCreateManyArgs>(args?: SelectSubset<T, AdmitCardVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdmitCardVersions and returns the data saved in the database.
     * @param {AdmitCardVersionCreateManyAndReturnArgs} args - Arguments to create many AdmitCardVersions.
     * @example
     * // Create many AdmitCardVersions
     * const admitCardVersion = await prisma.admitCardVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdmitCardVersions and only return the `id`
     * const admitCardVersionWithIdOnly = await prisma.admitCardVersion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdmitCardVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, AdmitCardVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AdmitCardVersion.
     * @param {AdmitCardVersionDeleteArgs} args - Arguments to delete one AdmitCardVersion.
     * @example
     * // Delete one AdmitCardVersion
     * const AdmitCardVersion = await prisma.admitCardVersion.delete({
     *   where: {
     *     // ... filter to delete one AdmitCardVersion
     *   }
     * })
     * 
     */
    delete<T extends AdmitCardVersionDeleteArgs>(args: SelectSubset<T, AdmitCardVersionDeleteArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AdmitCardVersion.
     * @param {AdmitCardVersionUpdateArgs} args - Arguments to update one AdmitCardVersion.
     * @example
     * // Update one AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdmitCardVersionUpdateArgs>(args: SelectSubset<T, AdmitCardVersionUpdateArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AdmitCardVersions.
     * @param {AdmitCardVersionDeleteManyArgs} args - Arguments to filter AdmitCardVersions to delete.
     * @example
     * // Delete a few AdmitCardVersions
     * const { count } = await prisma.admitCardVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdmitCardVersionDeleteManyArgs>(args?: SelectSubset<T, AdmitCardVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCardVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdmitCardVersions
     * const admitCardVersion = await prisma.admitCardVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdmitCardVersionUpdateManyArgs>(args: SelectSubset<T, AdmitCardVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCardVersions and returns the data updated in the database.
     * @param {AdmitCardVersionUpdateManyAndReturnArgs} args - Arguments to update many AdmitCardVersions.
     * @example
     * // Update many AdmitCardVersions
     * const admitCardVersion = await prisma.admitCardVersion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AdmitCardVersions and only return the `id`
     * const admitCardVersionWithIdOnly = await prisma.admitCardVersion.updateManyAndReturn({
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
    updateManyAndReturn<T extends AdmitCardVersionUpdateManyAndReturnArgs>(args: SelectSubset<T, AdmitCardVersionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AdmitCardVersion.
     * @param {AdmitCardVersionUpsertArgs} args - Arguments to update or create a AdmitCardVersion.
     * @example
     * // Update or create a AdmitCardVersion
     * const admitCardVersion = await prisma.admitCardVersion.upsert({
     *   create: {
     *     // ... data to create a AdmitCardVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdmitCardVersion we want to update
     *   }
     * })
     */
    upsert<T extends AdmitCardVersionUpsertArgs>(args: SelectSubset<T, AdmitCardVersionUpsertArgs<ExtArgs>>): Prisma__AdmitCardVersionClient<$Result.GetResult<Prisma.$AdmitCardVersionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AdmitCardVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionCountArgs} args - Arguments to filter AdmitCardVersions to count.
     * @example
     * // Count the number of AdmitCardVersions
     * const count = await prisma.admitCardVersion.count({
     *   where: {
     *     // ... the filter for the AdmitCardVersions we want to count
     *   }
     * })
    **/
    count<T extends AdmitCardVersionCountArgs>(
      args?: Subset<T, AdmitCardVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdmitCardVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdmitCardVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdmitCardVersionAggregateArgs>(args: Subset<T, AdmitCardVersionAggregateArgs>): Prisma.PrismaPromise<GetAdmitCardVersionAggregateType<T>>

    /**
     * Group by AdmitCardVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardVersionGroupByArgs} args - Group by arguments.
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
      T extends AdmitCardVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdmitCardVersionGroupByArgs['orderBy'] }
        : { orderBy?: AdmitCardVersionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AdmitCardVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdmitCardVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdmitCardVersion model
   */
  readonly fields: AdmitCardVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdmitCardVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdmitCardVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    admitCard<T extends AdmitCardDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AdmitCardDefaultArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AdmitCardVersion model
   */
  interface AdmitCardVersionFieldRefs {
    readonly id: FieldRef<"AdmitCardVersion", 'String'>
    readonly admitCardId: FieldRef<"AdmitCardVersion", 'String'>
    readonly applicantId: FieldRef<"AdmitCardVersion", 'String'>
    readonly versionNo: FieldRef<"AdmitCardVersion", 'Int'>
    readonly seatAssignmentId: FieldRef<"AdmitCardVersion", 'String'>
    readonly photoSha256: FieldRef<"AdmitCardVersion", 'String'>
    readonly qrTokenJti: FieldRef<"AdmitCardVersion", 'String'>
    readonly objectKey: FieldRef<"AdmitCardVersion", 'String'>
    readonly status: FieldRef<"AdmitCardVersion", 'AdmitCardVersionStatus'>
    readonly createdAt: FieldRef<"AdmitCardVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AdmitCardVersion findUnique
   */
  export type AdmitCardVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCardVersion to fetch.
     */
    where: AdmitCardVersionWhereUniqueInput
  }

  /**
   * AdmitCardVersion findUniqueOrThrow
   */
  export type AdmitCardVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCardVersion to fetch.
     */
    where: AdmitCardVersionWhereUniqueInput
  }

  /**
   * AdmitCardVersion findFirst
   */
  export type AdmitCardVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCardVersion to fetch.
     */
    where?: AdmitCardVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCardVersions to fetch.
     */
    orderBy?: AdmitCardVersionOrderByWithRelationInput | AdmitCardVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCardVersions.
     */
    cursor?: AdmitCardVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCardVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCardVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCardVersions.
     */
    distinct?: AdmitCardVersionScalarFieldEnum | AdmitCardVersionScalarFieldEnum[]
  }

  /**
   * AdmitCardVersion findFirstOrThrow
   */
  export type AdmitCardVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCardVersion to fetch.
     */
    where?: AdmitCardVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCardVersions to fetch.
     */
    orderBy?: AdmitCardVersionOrderByWithRelationInput | AdmitCardVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCardVersions.
     */
    cursor?: AdmitCardVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCardVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCardVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCardVersions.
     */
    distinct?: AdmitCardVersionScalarFieldEnum | AdmitCardVersionScalarFieldEnum[]
  }

  /**
   * AdmitCardVersion findMany
   */
  export type AdmitCardVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter, which AdmitCardVersions to fetch.
     */
    where?: AdmitCardVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCardVersions to fetch.
     */
    orderBy?: AdmitCardVersionOrderByWithRelationInput | AdmitCardVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdmitCardVersions.
     */
    cursor?: AdmitCardVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCardVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCardVersions.
     */
    skip?: number
    distinct?: AdmitCardVersionScalarFieldEnum | AdmitCardVersionScalarFieldEnum[]
  }

  /**
   * AdmitCardVersion create
   */
  export type AdmitCardVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a AdmitCardVersion.
     */
    data: XOR<AdmitCardVersionCreateInput, AdmitCardVersionUncheckedCreateInput>
  }

  /**
   * AdmitCardVersion createMany
   */
  export type AdmitCardVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdmitCardVersions.
     */
    data: AdmitCardVersionCreateManyInput | AdmitCardVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdmitCardVersion createManyAndReturn
   */
  export type AdmitCardVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * The data used to create many AdmitCardVersions.
     */
    data: AdmitCardVersionCreateManyInput | AdmitCardVersionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AdmitCardVersion update
   */
  export type AdmitCardVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a AdmitCardVersion.
     */
    data: XOR<AdmitCardVersionUpdateInput, AdmitCardVersionUncheckedUpdateInput>
    /**
     * Choose, which AdmitCardVersion to update.
     */
    where: AdmitCardVersionWhereUniqueInput
  }

  /**
   * AdmitCardVersion updateMany
   */
  export type AdmitCardVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdmitCardVersions.
     */
    data: XOR<AdmitCardVersionUpdateManyMutationInput, AdmitCardVersionUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCardVersions to update
     */
    where?: AdmitCardVersionWhereInput
    /**
     * Limit how many AdmitCardVersions to update.
     */
    limit?: number
  }

  /**
   * AdmitCardVersion updateManyAndReturn
   */
  export type AdmitCardVersionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * The data used to update AdmitCardVersions.
     */
    data: XOR<AdmitCardVersionUpdateManyMutationInput, AdmitCardVersionUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCardVersions to update
     */
    where?: AdmitCardVersionWhereInput
    /**
     * Limit how many AdmitCardVersions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AdmitCardVersion upsert
   */
  export type AdmitCardVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the AdmitCardVersion to update in case it exists.
     */
    where: AdmitCardVersionWhereUniqueInput
    /**
     * In case the AdmitCardVersion found by the `where` argument doesn't exist, create a new AdmitCardVersion with this data.
     */
    create: XOR<AdmitCardVersionCreateInput, AdmitCardVersionUncheckedCreateInput>
    /**
     * In case the AdmitCardVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdmitCardVersionUpdateInput, AdmitCardVersionUncheckedUpdateInput>
  }

  /**
   * AdmitCardVersion delete
   */
  export type AdmitCardVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
    /**
     * Filter which AdmitCardVersion to delete.
     */
    where: AdmitCardVersionWhereUniqueInput
  }

  /**
   * AdmitCardVersion deleteMany
   */
  export type AdmitCardVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCardVersions to delete
     */
    where?: AdmitCardVersionWhereInput
    /**
     * Limit how many AdmitCardVersions to delete.
     */
    limit?: number
  }

  /**
   * AdmitCardVersion without action
   */
  export type AdmitCardVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCardVersion
     */
    select?: AdmitCardVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCardVersion
     */
    omit?: AdmitCardVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdmitCardVersionInclude<ExtArgs> | null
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


  export const ApplicantAllocationInputScalarFieldEnum: {
    applicantId: 'applicantId',
    examCycle: 'examCycle',
    prefDistrict1: 'prefDistrict1',
    prefDistrict2: 'prefDistrict2',
    prefDistrict3: 'prefDistrict3',
    needsGroundFloor: 'needsGroundFloor',
    needsScribe: 'needsScribe',
    photoObjectKey: 'photoObjectKey',
    photoSha256: 'photoSha256',
    eligibleForAllocation: 'eligibleForAllocation',
    appliedAt: 'appliedAt',
    updatedAt: 'updatedAt'
  };

  export type ApplicantAllocationInputScalarFieldEnum = (typeof ApplicantAllocationInputScalarFieldEnum)[keyof typeof ApplicantAllocationInputScalarFieldEnum]


  export const CentreScalarFieldEnum: {
    id: 'id',
    code: 'code',
    districtCode: 'districtCode',
    name: 'name',
    status: 'status'
  };

  export type CentreScalarFieldEnum = (typeof CentreScalarFieldEnum)[keyof typeof CentreScalarFieldEnum]


  export const CentreShiftScalarFieldEnum: {
    id: 'id',
    centreId: 'centreId',
    shiftId: 'shiftId',
    totalCapacity: 'totalCapacity',
    groundFloorCapacity: 'groundFloorCapacity',
    scribeCapacity: 'scribeCapacity',
    totalAllocated: 'totalAllocated',
    groundFloorAllocated: 'groundFloorAllocated',
    scribeAllocated: 'scribeAllocated',
    status: 'status'
  };

  export type CentreShiftScalarFieldEnum = (typeof CentreShiftScalarFieldEnum)[keyof typeof CentreShiftScalarFieldEnum]


  export const AllocationRunScalarFieldEnum: {
    id: 'id',
    runType: 'runType',
    status: 'status',
    resultChecksum: 'resultChecksum',
    placedCount: 'placedCount',
    unplacedCount: 'unplacedCount',
    startedAt: 'startedAt',
    completedAt: 'completedAt'
  };

  export type AllocationRunScalarFieldEnum = (typeof AllocationRunScalarFieldEnum)[keyof typeof AllocationRunScalarFieldEnum]


  export const SeatAssignmentScalarFieldEnum: {
    id: 'id',
    allocationRunId: 'allocationRunId',
    applicantId: 'applicantId',
    centreShiftId: 'centreShiftId',
    seatNumber: 'seatNumber',
    isGroundFloor: 'isGroundFloor',
    hasScribe: 'hasScribe',
    status: 'status',
    assignedAt: 'assignedAt'
  };

  export type SeatAssignmentScalarFieldEnum = (typeof SeatAssignmentScalarFieldEnum)[keyof typeof SeatAssignmentScalarFieldEnum]


  export const UnplacedAllocationScalarFieldEnum: {
    id: 'id',
    allocationRunId: 'allocationRunId',
    applicantId: 'applicantId',
    reasonCode: 'reasonCode',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type UnplacedAllocationScalarFieldEnum = (typeof UnplacedAllocationScalarFieldEnum)[keyof typeof UnplacedAllocationScalarFieldEnum]


  export const AdmitCardScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    activeVersion: 'activeVersion',
    status: 'status',
    currentObjectKey: 'currentObjectKey',
    updatedAt: 'updatedAt'
  };

  export type AdmitCardScalarFieldEnum = (typeof AdmitCardScalarFieldEnum)[keyof typeof AdmitCardScalarFieldEnum]


  export const AdmitCardVersionScalarFieldEnum: {
    id: 'id',
    admitCardId: 'admitCardId',
    applicantId: 'applicantId',
    versionNo: 'versionNo',
    seatAssignmentId: 'seatAssignmentId',
    photoSha256: 'photoSha256',
    qrTokenJti: 'qrTokenJti',
    objectKey: 'objectKey',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type AdmitCardVersionScalarFieldEnum = (typeof AdmitCardVersionScalarFieldEnum)[keyof typeof AdmitCardVersionScalarFieldEnum]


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
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'CentreStatus'
   */
  export type EnumCentreStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CentreStatus'>
    


  /**
   * Reference to a field of type 'CentreStatus[]'
   */
  export type ListEnumCentreStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CentreStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'AllocationRunType'
   */
  export type EnumAllocationRunTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AllocationRunType'>
    


  /**
   * Reference to a field of type 'AllocationRunType[]'
   */
  export type ListEnumAllocationRunTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AllocationRunType[]'>
    


  /**
   * Reference to a field of type 'AllocationRunStatus'
   */
  export type EnumAllocationRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AllocationRunStatus'>
    


  /**
   * Reference to a field of type 'AllocationRunStatus[]'
   */
  export type ListEnumAllocationRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AllocationRunStatus[]'>
    


  /**
   * Reference to a field of type 'SeatAssignmentStatus'
   */
  export type EnumSeatAssignmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SeatAssignmentStatus'>
    


  /**
   * Reference to a field of type 'SeatAssignmentStatus[]'
   */
  export type ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SeatAssignmentStatus[]'>
    


  /**
   * Reference to a field of type 'AdmitCardStatus'
   */
  export type EnumAdmitCardStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdmitCardStatus'>
    


  /**
   * Reference to a field of type 'AdmitCardStatus[]'
   */
  export type ListEnumAdmitCardStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdmitCardStatus[]'>
    


  /**
   * Reference to a field of type 'AdmitCardVersionStatus'
   */
  export type EnumAdmitCardVersionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdmitCardVersionStatus'>
    


  /**
   * Reference to a field of type 'AdmitCardVersionStatus[]'
   */
  export type ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdmitCardVersionStatus[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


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


  export type ApplicantAllocationInputWhereInput = {
    AND?: ApplicantAllocationInputWhereInput | ApplicantAllocationInputWhereInput[]
    OR?: ApplicantAllocationInputWhereInput[]
    NOT?: ApplicantAllocationInputWhereInput | ApplicantAllocationInputWhereInput[]
    applicantId?: UuidFilter<"ApplicantAllocationInput"> | string
    examCycle?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict1?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict2?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict3?: StringFilter<"ApplicantAllocationInput"> | string
    needsGroundFloor?: BoolFilter<"ApplicantAllocationInput"> | boolean
    needsScribe?: BoolFilter<"ApplicantAllocationInput"> | boolean
    photoObjectKey?: StringNullableFilter<"ApplicantAllocationInput"> | string | null
    photoSha256?: StringNullableFilter<"ApplicantAllocationInput"> | string | null
    eligibleForAllocation?: BoolFilter<"ApplicantAllocationInput"> | boolean
    appliedAt?: DateTimeFilter<"ApplicantAllocationInput"> | Date | string
    updatedAt?: DateTimeFilter<"ApplicantAllocationInput"> | Date | string
  }

  export type ApplicantAllocationInputOrderByWithRelationInput = {
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    photoObjectKey?: SortOrderInput | SortOrder
    photoSha256?: SortOrderInput | SortOrder
    eligibleForAllocation?: SortOrder
    appliedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicantAllocationInputWhereUniqueInput = Prisma.AtLeast<{
    applicantId?: string
    AND?: ApplicantAllocationInputWhereInput | ApplicantAllocationInputWhereInput[]
    OR?: ApplicantAllocationInputWhereInput[]
    NOT?: ApplicantAllocationInputWhereInput | ApplicantAllocationInputWhereInput[]
    examCycle?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict1?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict2?: StringFilter<"ApplicantAllocationInput"> | string
    prefDistrict3?: StringFilter<"ApplicantAllocationInput"> | string
    needsGroundFloor?: BoolFilter<"ApplicantAllocationInput"> | boolean
    needsScribe?: BoolFilter<"ApplicantAllocationInput"> | boolean
    photoObjectKey?: StringNullableFilter<"ApplicantAllocationInput"> | string | null
    photoSha256?: StringNullableFilter<"ApplicantAllocationInput"> | string | null
    eligibleForAllocation?: BoolFilter<"ApplicantAllocationInput"> | boolean
    appliedAt?: DateTimeFilter<"ApplicantAllocationInput"> | Date | string
    updatedAt?: DateTimeFilter<"ApplicantAllocationInput"> | Date | string
  }, "applicantId">

  export type ApplicantAllocationInputOrderByWithAggregationInput = {
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    photoObjectKey?: SortOrderInput | SortOrder
    photoSha256?: SortOrderInput | SortOrder
    eligibleForAllocation?: SortOrder
    appliedAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ApplicantAllocationInputCountOrderByAggregateInput
    _max?: ApplicantAllocationInputMaxOrderByAggregateInput
    _min?: ApplicantAllocationInputMinOrderByAggregateInput
  }

  export type ApplicantAllocationInputScalarWhereWithAggregatesInput = {
    AND?: ApplicantAllocationInputScalarWhereWithAggregatesInput | ApplicantAllocationInputScalarWhereWithAggregatesInput[]
    OR?: ApplicantAllocationInputScalarWhereWithAggregatesInput[]
    NOT?: ApplicantAllocationInputScalarWhereWithAggregatesInput | ApplicantAllocationInputScalarWhereWithAggregatesInput[]
    applicantId?: UuidWithAggregatesFilter<"ApplicantAllocationInput"> | string
    examCycle?: StringWithAggregatesFilter<"ApplicantAllocationInput"> | string
    prefDistrict1?: StringWithAggregatesFilter<"ApplicantAllocationInput"> | string
    prefDistrict2?: StringWithAggregatesFilter<"ApplicantAllocationInput"> | string
    prefDistrict3?: StringWithAggregatesFilter<"ApplicantAllocationInput"> | string
    needsGroundFloor?: BoolWithAggregatesFilter<"ApplicantAllocationInput"> | boolean
    needsScribe?: BoolWithAggregatesFilter<"ApplicantAllocationInput"> | boolean
    photoObjectKey?: StringNullableWithAggregatesFilter<"ApplicantAllocationInput"> | string | null
    photoSha256?: StringNullableWithAggregatesFilter<"ApplicantAllocationInput"> | string | null
    eligibleForAllocation?: BoolWithAggregatesFilter<"ApplicantAllocationInput"> | boolean
    appliedAt?: DateTimeWithAggregatesFilter<"ApplicantAllocationInput"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ApplicantAllocationInput"> | Date | string
  }

  export type CentreWhereInput = {
    AND?: CentreWhereInput | CentreWhereInput[]
    OR?: CentreWhereInput[]
    NOT?: CentreWhereInput | CentreWhereInput[]
    id?: UuidFilter<"Centre"> | string
    code?: StringFilter<"Centre"> | string
    districtCode?: StringFilter<"Centre"> | string
    name?: StringFilter<"Centre"> | string
    status?: EnumCentreStatusFilter<"Centre"> | $Enums.CentreStatus
    shifts?: CentreShiftListRelationFilter
  }

  export type CentreOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    districtCode?: SortOrder
    name?: SortOrder
    status?: SortOrder
    shifts?: CentreShiftOrderByRelationAggregateInput
  }

  export type CentreWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: CentreWhereInput | CentreWhereInput[]
    OR?: CentreWhereInput[]
    NOT?: CentreWhereInput | CentreWhereInput[]
    districtCode?: StringFilter<"Centre"> | string
    name?: StringFilter<"Centre"> | string
    status?: EnumCentreStatusFilter<"Centre"> | $Enums.CentreStatus
    shifts?: CentreShiftListRelationFilter
  }, "id" | "code">

  export type CentreOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    districtCode?: SortOrder
    name?: SortOrder
    status?: SortOrder
    _count?: CentreCountOrderByAggregateInput
    _max?: CentreMaxOrderByAggregateInput
    _min?: CentreMinOrderByAggregateInput
  }

  export type CentreScalarWhereWithAggregatesInput = {
    AND?: CentreScalarWhereWithAggregatesInput | CentreScalarWhereWithAggregatesInput[]
    OR?: CentreScalarWhereWithAggregatesInput[]
    NOT?: CentreScalarWhereWithAggregatesInput | CentreScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Centre"> | string
    code?: StringWithAggregatesFilter<"Centre"> | string
    districtCode?: StringWithAggregatesFilter<"Centre"> | string
    name?: StringWithAggregatesFilter<"Centre"> | string
    status?: EnumCentreStatusWithAggregatesFilter<"Centre"> | $Enums.CentreStatus
  }

  export type CentreShiftWhereInput = {
    AND?: CentreShiftWhereInput | CentreShiftWhereInput[]
    OR?: CentreShiftWhereInput[]
    NOT?: CentreShiftWhereInput | CentreShiftWhereInput[]
    id?: UuidFilter<"CentreShift"> | string
    centreId?: UuidFilter<"CentreShift"> | string
    shiftId?: IntFilter<"CentreShift"> | number
    totalCapacity?: IntFilter<"CentreShift"> | number
    groundFloorCapacity?: IntFilter<"CentreShift"> | number
    scribeCapacity?: IntFilter<"CentreShift"> | number
    totalAllocated?: IntFilter<"CentreShift"> | number
    groundFloorAllocated?: IntFilter<"CentreShift"> | number
    scribeAllocated?: IntFilter<"CentreShift"> | number
    status?: EnumCentreStatusFilter<"CentreShift"> | $Enums.CentreStatus
    centre?: XOR<CentreScalarRelationFilter, CentreWhereInput>
    assignments?: SeatAssignmentListRelationFilter
  }

  export type CentreShiftOrderByWithRelationInput = {
    id?: SortOrder
    centreId?: SortOrder
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
    status?: SortOrder
    centre?: CentreOrderByWithRelationInput
    assignments?: SeatAssignmentOrderByRelationAggregateInput
  }

  export type CentreShiftWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    centreId_shiftId?: CentreShiftCentreIdShiftIdCompoundUniqueInput
    AND?: CentreShiftWhereInput | CentreShiftWhereInput[]
    OR?: CentreShiftWhereInput[]
    NOT?: CentreShiftWhereInput | CentreShiftWhereInput[]
    centreId?: UuidFilter<"CentreShift"> | string
    shiftId?: IntFilter<"CentreShift"> | number
    totalCapacity?: IntFilter<"CentreShift"> | number
    groundFloorCapacity?: IntFilter<"CentreShift"> | number
    scribeCapacity?: IntFilter<"CentreShift"> | number
    totalAllocated?: IntFilter<"CentreShift"> | number
    groundFloorAllocated?: IntFilter<"CentreShift"> | number
    scribeAllocated?: IntFilter<"CentreShift"> | number
    status?: EnumCentreStatusFilter<"CentreShift"> | $Enums.CentreStatus
    centre?: XOR<CentreScalarRelationFilter, CentreWhereInput>
    assignments?: SeatAssignmentListRelationFilter
  }, "id" | "centreId_shiftId">

  export type CentreShiftOrderByWithAggregationInput = {
    id?: SortOrder
    centreId?: SortOrder
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
    status?: SortOrder
    _count?: CentreShiftCountOrderByAggregateInput
    _avg?: CentreShiftAvgOrderByAggregateInput
    _max?: CentreShiftMaxOrderByAggregateInput
    _min?: CentreShiftMinOrderByAggregateInput
    _sum?: CentreShiftSumOrderByAggregateInput
  }

  export type CentreShiftScalarWhereWithAggregatesInput = {
    AND?: CentreShiftScalarWhereWithAggregatesInput | CentreShiftScalarWhereWithAggregatesInput[]
    OR?: CentreShiftScalarWhereWithAggregatesInput[]
    NOT?: CentreShiftScalarWhereWithAggregatesInput | CentreShiftScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CentreShift"> | string
    centreId?: UuidWithAggregatesFilter<"CentreShift"> | string
    shiftId?: IntWithAggregatesFilter<"CentreShift"> | number
    totalCapacity?: IntWithAggregatesFilter<"CentreShift"> | number
    groundFloorCapacity?: IntWithAggregatesFilter<"CentreShift"> | number
    scribeCapacity?: IntWithAggregatesFilter<"CentreShift"> | number
    totalAllocated?: IntWithAggregatesFilter<"CentreShift"> | number
    groundFloorAllocated?: IntWithAggregatesFilter<"CentreShift"> | number
    scribeAllocated?: IntWithAggregatesFilter<"CentreShift"> | number
    status?: EnumCentreStatusWithAggregatesFilter<"CentreShift"> | $Enums.CentreStatus
  }

  export type AllocationRunWhereInput = {
    AND?: AllocationRunWhereInput | AllocationRunWhereInput[]
    OR?: AllocationRunWhereInput[]
    NOT?: AllocationRunWhereInput | AllocationRunWhereInput[]
    id?: UuidFilter<"AllocationRun"> | string
    runType?: EnumAllocationRunTypeFilter<"AllocationRun"> | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFilter<"AllocationRun"> | $Enums.AllocationRunStatus
    resultChecksum?: StringNullableFilter<"AllocationRun"> | string | null
    placedCount?: IntFilter<"AllocationRun"> | number
    unplacedCount?: IntFilter<"AllocationRun"> | number
    startedAt?: DateTimeFilter<"AllocationRun"> | Date | string
    completedAt?: DateTimeNullableFilter<"AllocationRun"> | Date | string | null
  }

  export type AllocationRunOrderByWithRelationInput = {
    id?: SortOrder
    runType?: SortOrder
    status?: SortOrder
    resultChecksum?: SortOrderInput | SortOrder
    placedCount?: SortOrder
    unplacedCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
  }

  export type AllocationRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AllocationRunWhereInput | AllocationRunWhereInput[]
    OR?: AllocationRunWhereInput[]
    NOT?: AllocationRunWhereInput | AllocationRunWhereInput[]
    runType?: EnumAllocationRunTypeFilter<"AllocationRun"> | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFilter<"AllocationRun"> | $Enums.AllocationRunStatus
    resultChecksum?: StringNullableFilter<"AllocationRun"> | string | null
    placedCount?: IntFilter<"AllocationRun"> | number
    unplacedCount?: IntFilter<"AllocationRun"> | number
    startedAt?: DateTimeFilter<"AllocationRun"> | Date | string
    completedAt?: DateTimeNullableFilter<"AllocationRun"> | Date | string | null
  }, "id">

  export type AllocationRunOrderByWithAggregationInput = {
    id?: SortOrder
    runType?: SortOrder
    status?: SortOrder
    resultChecksum?: SortOrderInput | SortOrder
    placedCount?: SortOrder
    unplacedCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    _count?: AllocationRunCountOrderByAggregateInput
    _avg?: AllocationRunAvgOrderByAggregateInput
    _max?: AllocationRunMaxOrderByAggregateInput
    _min?: AllocationRunMinOrderByAggregateInput
    _sum?: AllocationRunSumOrderByAggregateInput
  }

  export type AllocationRunScalarWhereWithAggregatesInput = {
    AND?: AllocationRunScalarWhereWithAggregatesInput | AllocationRunScalarWhereWithAggregatesInput[]
    OR?: AllocationRunScalarWhereWithAggregatesInput[]
    NOT?: AllocationRunScalarWhereWithAggregatesInput | AllocationRunScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AllocationRun"> | string
    runType?: EnumAllocationRunTypeWithAggregatesFilter<"AllocationRun"> | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusWithAggregatesFilter<"AllocationRun"> | $Enums.AllocationRunStatus
    resultChecksum?: StringNullableWithAggregatesFilter<"AllocationRun"> | string | null
    placedCount?: IntWithAggregatesFilter<"AllocationRun"> | number
    unplacedCount?: IntWithAggregatesFilter<"AllocationRun"> | number
    startedAt?: DateTimeWithAggregatesFilter<"AllocationRun"> | Date | string
    completedAt?: DateTimeNullableWithAggregatesFilter<"AllocationRun"> | Date | string | null
  }

  export type SeatAssignmentWhereInput = {
    AND?: SeatAssignmentWhereInput | SeatAssignmentWhereInput[]
    OR?: SeatAssignmentWhereInput[]
    NOT?: SeatAssignmentWhereInput | SeatAssignmentWhereInput[]
    id?: UuidFilter<"SeatAssignment"> | string
    allocationRunId?: UuidFilter<"SeatAssignment"> | string
    applicantId?: UuidFilter<"SeatAssignment"> | string
    centreShiftId?: UuidFilter<"SeatAssignment"> | string
    seatNumber?: IntFilter<"SeatAssignment"> | number
    isGroundFloor?: BoolFilter<"SeatAssignment"> | boolean
    hasScribe?: BoolFilter<"SeatAssignment"> | boolean
    status?: EnumSeatAssignmentStatusFilter<"SeatAssignment"> | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFilter<"SeatAssignment"> | Date | string
    centreShift?: XOR<CentreShiftScalarRelationFilter, CentreShiftWhereInput>
  }

  export type SeatAssignmentOrderByWithRelationInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    centreShiftId?: SortOrder
    seatNumber?: SortOrder
    isGroundFloor?: SortOrder
    hasScribe?: SortOrder
    status?: SortOrder
    assignedAt?: SortOrder
    centreShift?: CentreShiftOrderByWithRelationInput
  }

  export type SeatAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SeatAssignmentWhereInput | SeatAssignmentWhereInput[]
    OR?: SeatAssignmentWhereInput[]
    NOT?: SeatAssignmentWhereInput | SeatAssignmentWhereInput[]
    allocationRunId?: UuidFilter<"SeatAssignment"> | string
    applicantId?: UuidFilter<"SeatAssignment"> | string
    centreShiftId?: UuidFilter<"SeatAssignment"> | string
    seatNumber?: IntFilter<"SeatAssignment"> | number
    isGroundFloor?: BoolFilter<"SeatAssignment"> | boolean
    hasScribe?: BoolFilter<"SeatAssignment"> | boolean
    status?: EnumSeatAssignmentStatusFilter<"SeatAssignment"> | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFilter<"SeatAssignment"> | Date | string
    centreShift?: XOR<CentreShiftScalarRelationFilter, CentreShiftWhereInput>
  }, "id">

  export type SeatAssignmentOrderByWithAggregationInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    centreShiftId?: SortOrder
    seatNumber?: SortOrder
    isGroundFloor?: SortOrder
    hasScribe?: SortOrder
    status?: SortOrder
    assignedAt?: SortOrder
    _count?: SeatAssignmentCountOrderByAggregateInput
    _avg?: SeatAssignmentAvgOrderByAggregateInput
    _max?: SeatAssignmentMaxOrderByAggregateInput
    _min?: SeatAssignmentMinOrderByAggregateInput
    _sum?: SeatAssignmentSumOrderByAggregateInput
  }

  export type SeatAssignmentScalarWhereWithAggregatesInput = {
    AND?: SeatAssignmentScalarWhereWithAggregatesInput | SeatAssignmentScalarWhereWithAggregatesInput[]
    OR?: SeatAssignmentScalarWhereWithAggregatesInput[]
    NOT?: SeatAssignmentScalarWhereWithAggregatesInput | SeatAssignmentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SeatAssignment"> | string
    allocationRunId?: UuidWithAggregatesFilter<"SeatAssignment"> | string
    applicantId?: UuidWithAggregatesFilter<"SeatAssignment"> | string
    centreShiftId?: UuidWithAggregatesFilter<"SeatAssignment"> | string
    seatNumber?: IntWithAggregatesFilter<"SeatAssignment"> | number
    isGroundFloor?: BoolWithAggregatesFilter<"SeatAssignment"> | boolean
    hasScribe?: BoolWithAggregatesFilter<"SeatAssignment"> | boolean
    status?: EnumSeatAssignmentStatusWithAggregatesFilter<"SeatAssignment"> | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeWithAggregatesFilter<"SeatAssignment"> | Date | string
  }

  export type UnplacedAllocationWhereInput = {
    AND?: UnplacedAllocationWhereInput | UnplacedAllocationWhereInput[]
    OR?: UnplacedAllocationWhereInput[]
    NOT?: UnplacedAllocationWhereInput | UnplacedAllocationWhereInput[]
    id?: UuidFilter<"UnplacedAllocation"> | string
    allocationRunId?: UuidFilter<"UnplacedAllocation"> | string
    applicantId?: UuidFilter<"UnplacedAllocation"> | string
    reasonCode?: StringFilter<"UnplacedAllocation"> | string
    status?: StringFilter<"UnplacedAllocation"> | string
    createdAt?: DateTimeFilter<"UnplacedAllocation"> | Date | string
  }

  export type UnplacedAllocationOrderByWithRelationInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    reasonCode?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type UnplacedAllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: UnplacedAllocationWhereInput | UnplacedAllocationWhereInput[]
    OR?: UnplacedAllocationWhereInput[]
    NOT?: UnplacedAllocationWhereInput | UnplacedAllocationWhereInput[]
    allocationRunId?: UuidFilter<"UnplacedAllocation"> | string
    applicantId?: UuidFilter<"UnplacedAllocation"> | string
    reasonCode?: StringFilter<"UnplacedAllocation"> | string
    status?: StringFilter<"UnplacedAllocation"> | string
    createdAt?: DateTimeFilter<"UnplacedAllocation"> | Date | string
  }, "id">

  export type UnplacedAllocationOrderByWithAggregationInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    reasonCode?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: UnplacedAllocationCountOrderByAggregateInput
    _max?: UnplacedAllocationMaxOrderByAggregateInput
    _min?: UnplacedAllocationMinOrderByAggregateInput
  }

  export type UnplacedAllocationScalarWhereWithAggregatesInput = {
    AND?: UnplacedAllocationScalarWhereWithAggregatesInput | UnplacedAllocationScalarWhereWithAggregatesInput[]
    OR?: UnplacedAllocationScalarWhereWithAggregatesInput[]
    NOT?: UnplacedAllocationScalarWhereWithAggregatesInput | UnplacedAllocationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"UnplacedAllocation"> | string
    allocationRunId?: UuidWithAggregatesFilter<"UnplacedAllocation"> | string
    applicantId?: UuidWithAggregatesFilter<"UnplacedAllocation"> | string
    reasonCode?: StringWithAggregatesFilter<"UnplacedAllocation"> | string
    status?: StringWithAggregatesFilter<"UnplacedAllocation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UnplacedAllocation"> | Date | string
  }

  export type AdmitCardWhereInput = {
    AND?: AdmitCardWhereInput | AdmitCardWhereInput[]
    OR?: AdmitCardWhereInput[]
    NOT?: AdmitCardWhereInput | AdmitCardWhereInput[]
    id?: UuidFilter<"AdmitCard"> | string
    applicantId?: UuidFilter<"AdmitCard"> | string
    activeVersion?: IntFilter<"AdmitCard"> | number
    status?: EnumAdmitCardStatusFilter<"AdmitCard"> | $Enums.AdmitCardStatus
    currentObjectKey?: StringNullableFilter<"AdmitCard"> | string | null
    updatedAt?: DateTimeFilter<"AdmitCard"> | Date | string
    versions?: AdmitCardVersionListRelationFilter
  }

  export type AdmitCardOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    activeVersion?: SortOrder
    status?: SortOrder
    currentObjectKey?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    versions?: AdmitCardVersionOrderByRelationAggregateInput
  }

  export type AdmitCardWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId?: string
    AND?: AdmitCardWhereInput | AdmitCardWhereInput[]
    OR?: AdmitCardWhereInput[]
    NOT?: AdmitCardWhereInput | AdmitCardWhereInput[]
    activeVersion?: IntFilter<"AdmitCard"> | number
    status?: EnumAdmitCardStatusFilter<"AdmitCard"> | $Enums.AdmitCardStatus
    currentObjectKey?: StringNullableFilter<"AdmitCard"> | string | null
    updatedAt?: DateTimeFilter<"AdmitCard"> | Date | string
    versions?: AdmitCardVersionListRelationFilter
  }, "id" | "applicantId">

  export type AdmitCardOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    activeVersion?: SortOrder
    status?: SortOrder
    currentObjectKey?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: AdmitCardCountOrderByAggregateInput
    _avg?: AdmitCardAvgOrderByAggregateInput
    _max?: AdmitCardMaxOrderByAggregateInput
    _min?: AdmitCardMinOrderByAggregateInput
    _sum?: AdmitCardSumOrderByAggregateInput
  }

  export type AdmitCardScalarWhereWithAggregatesInput = {
    AND?: AdmitCardScalarWhereWithAggregatesInput | AdmitCardScalarWhereWithAggregatesInput[]
    OR?: AdmitCardScalarWhereWithAggregatesInput[]
    NOT?: AdmitCardScalarWhereWithAggregatesInput | AdmitCardScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AdmitCard"> | string
    applicantId?: UuidWithAggregatesFilter<"AdmitCard"> | string
    activeVersion?: IntWithAggregatesFilter<"AdmitCard"> | number
    status?: EnumAdmitCardStatusWithAggregatesFilter<"AdmitCard"> | $Enums.AdmitCardStatus
    currentObjectKey?: StringNullableWithAggregatesFilter<"AdmitCard"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"AdmitCard"> | Date | string
  }

  export type AdmitCardVersionWhereInput = {
    AND?: AdmitCardVersionWhereInput | AdmitCardVersionWhereInput[]
    OR?: AdmitCardVersionWhereInput[]
    NOT?: AdmitCardVersionWhereInput | AdmitCardVersionWhereInput[]
    id?: UuidFilter<"AdmitCardVersion"> | string
    admitCardId?: UuidFilter<"AdmitCardVersion"> | string
    applicantId?: UuidFilter<"AdmitCardVersion"> | string
    versionNo?: IntFilter<"AdmitCardVersion"> | number
    seatAssignmentId?: UuidFilter<"AdmitCardVersion"> | string
    photoSha256?: StringFilter<"AdmitCardVersion"> | string
    qrTokenJti?: StringFilter<"AdmitCardVersion"> | string
    objectKey?: StringFilter<"AdmitCardVersion"> | string
    status?: EnumAdmitCardVersionStatusFilter<"AdmitCardVersion"> | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFilter<"AdmitCardVersion"> | Date | string
    admitCard?: XOR<AdmitCardScalarRelationFilter, AdmitCardWhereInput>
  }

  export type AdmitCardVersionOrderByWithRelationInput = {
    id?: SortOrder
    admitCardId?: SortOrder
    applicantId?: SortOrder
    versionNo?: SortOrder
    seatAssignmentId?: SortOrder
    photoSha256?: SortOrder
    qrTokenJti?: SortOrder
    objectKey?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    admitCard?: AdmitCardOrderByWithRelationInput
  }

  export type AdmitCardVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    qrTokenJti?: string
    applicantId_versionNo?: AdmitCardVersionApplicantIdVersionNoCompoundUniqueInput
    AND?: AdmitCardVersionWhereInput | AdmitCardVersionWhereInput[]
    OR?: AdmitCardVersionWhereInput[]
    NOT?: AdmitCardVersionWhereInput | AdmitCardVersionWhereInput[]
    admitCardId?: UuidFilter<"AdmitCardVersion"> | string
    applicantId?: UuidFilter<"AdmitCardVersion"> | string
    versionNo?: IntFilter<"AdmitCardVersion"> | number
    seatAssignmentId?: UuidFilter<"AdmitCardVersion"> | string
    photoSha256?: StringFilter<"AdmitCardVersion"> | string
    objectKey?: StringFilter<"AdmitCardVersion"> | string
    status?: EnumAdmitCardVersionStatusFilter<"AdmitCardVersion"> | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFilter<"AdmitCardVersion"> | Date | string
    admitCard?: XOR<AdmitCardScalarRelationFilter, AdmitCardWhereInput>
  }, "id" | "qrTokenJti" | "applicantId_versionNo">

  export type AdmitCardVersionOrderByWithAggregationInput = {
    id?: SortOrder
    admitCardId?: SortOrder
    applicantId?: SortOrder
    versionNo?: SortOrder
    seatAssignmentId?: SortOrder
    photoSha256?: SortOrder
    qrTokenJti?: SortOrder
    objectKey?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: AdmitCardVersionCountOrderByAggregateInput
    _avg?: AdmitCardVersionAvgOrderByAggregateInput
    _max?: AdmitCardVersionMaxOrderByAggregateInput
    _min?: AdmitCardVersionMinOrderByAggregateInput
    _sum?: AdmitCardVersionSumOrderByAggregateInput
  }

  export type AdmitCardVersionScalarWhereWithAggregatesInput = {
    AND?: AdmitCardVersionScalarWhereWithAggregatesInput | AdmitCardVersionScalarWhereWithAggregatesInput[]
    OR?: AdmitCardVersionScalarWhereWithAggregatesInput[]
    NOT?: AdmitCardVersionScalarWhereWithAggregatesInput | AdmitCardVersionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AdmitCardVersion"> | string
    admitCardId?: UuidWithAggregatesFilter<"AdmitCardVersion"> | string
    applicantId?: UuidWithAggregatesFilter<"AdmitCardVersion"> | string
    versionNo?: IntWithAggregatesFilter<"AdmitCardVersion"> | number
    seatAssignmentId?: UuidWithAggregatesFilter<"AdmitCardVersion"> | string
    photoSha256?: StringWithAggregatesFilter<"AdmitCardVersion"> | string
    qrTokenJti?: StringWithAggregatesFilter<"AdmitCardVersion"> | string
    objectKey?: StringWithAggregatesFilter<"AdmitCardVersion"> | string
    status?: EnumAdmitCardVersionStatusWithAggregatesFilter<"AdmitCardVersion"> | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeWithAggregatesFilter<"AdmitCardVersion"> | Date | string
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

  export type ApplicantAllocationInputCreateInput = {
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    eligibleForAllocation?: boolean
    appliedAt: Date | string
    updatedAt?: Date | string
  }

  export type ApplicantAllocationInputUncheckedCreateInput = {
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    eligibleForAllocation?: boolean
    appliedAt: Date | string
    updatedAt?: Date | string
  }

  export type ApplicantAllocationInputUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    eligibleForAllocation?: BoolFieldUpdateOperationsInput | boolean
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantAllocationInputUncheckedUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    eligibleForAllocation?: BoolFieldUpdateOperationsInput | boolean
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantAllocationInputCreateManyInput = {
    applicantId: string
    examCycle: string
    prefDistrict1: string
    prefDistrict2: string
    prefDistrict3: string
    needsGroundFloor?: boolean
    needsScribe?: boolean
    photoObjectKey?: string | null
    photoSha256?: string | null
    eligibleForAllocation?: boolean
    appliedAt: Date | string
    updatedAt?: Date | string
  }

  export type ApplicantAllocationInputUpdateManyMutationInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    eligibleForAllocation?: BoolFieldUpdateOperationsInput | boolean
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicantAllocationInputUncheckedUpdateManyInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    prefDistrict1?: StringFieldUpdateOperationsInput | string
    prefDistrict2?: StringFieldUpdateOperationsInput | string
    prefDistrict3?: StringFieldUpdateOperationsInput | string
    needsGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    needsScribe?: BoolFieldUpdateOperationsInput | boolean
    photoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    photoSha256?: NullableStringFieldUpdateOperationsInput | string | null
    eligibleForAllocation?: BoolFieldUpdateOperationsInput | boolean
    appliedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CentreCreateInput = {
    id?: string
    code: string
    districtCode: string
    name: string
    status?: $Enums.CentreStatus
    shifts?: CentreShiftCreateNestedManyWithoutCentreInput
  }

  export type CentreUncheckedCreateInput = {
    id?: string
    code: string
    districtCode: string
    name: string
    status?: $Enums.CentreStatus
    shifts?: CentreShiftUncheckedCreateNestedManyWithoutCentreInput
  }

  export type CentreUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    shifts?: CentreShiftUpdateManyWithoutCentreNestedInput
  }

  export type CentreUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    shifts?: CentreShiftUncheckedUpdateManyWithoutCentreNestedInput
  }

  export type CentreCreateManyInput = {
    id?: string
    code: string
    districtCode: string
    name: string
    status?: $Enums.CentreStatus
  }

  export type CentreUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type CentreUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type CentreShiftCreateInput = {
    id?: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
    centre: CentreCreateNestedOneWithoutShiftsInput
    assignments?: SeatAssignmentCreateNestedManyWithoutCentreShiftInput
  }

  export type CentreShiftUncheckedCreateInput = {
    id?: string
    centreId: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
    assignments?: SeatAssignmentUncheckedCreateNestedManyWithoutCentreShiftInput
  }

  export type CentreShiftUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    centre?: CentreUpdateOneRequiredWithoutShiftsNestedInput
    assignments?: SeatAssignmentUpdateManyWithoutCentreShiftNestedInput
  }

  export type CentreShiftUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    assignments?: SeatAssignmentUncheckedUpdateManyWithoutCentreShiftNestedInput
  }

  export type CentreShiftCreateManyInput = {
    id?: string
    centreId: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
  }

  export type CentreShiftUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type CentreShiftUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type AllocationRunCreateInput = {
    id?: string
    runType: $Enums.AllocationRunType
    status?: $Enums.AllocationRunStatus
    resultChecksum?: string | null
    placedCount?: number
    unplacedCount?: number
    startedAt?: Date | string
    completedAt?: Date | string | null
  }

  export type AllocationRunUncheckedCreateInput = {
    id?: string
    runType: $Enums.AllocationRunType
    status?: $Enums.AllocationRunStatus
    resultChecksum?: string | null
    placedCount?: number
    unplacedCount?: number
    startedAt?: Date | string
    completedAt?: Date | string | null
  }

  export type AllocationRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    runType?: EnumAllocationRunTypeFieldUpdateOperationsInput | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFieldUpdateOperationsInput | $Enums.AllocationRunStatus
    resultChecksum?: NullableStringFieldUpdateOperationsInput | string | null
    placedCount?: IntFieldUpdateOperationsInput | number
    unplacedCount?: IntFieldUpdateOperationsInput | number
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AllocationRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    runType?: EnumAllocationRunTypeFieldUpdateOperationsInput | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFieldUpdateOperationsInput | $Enums.AllocationRunStatus
    resultChecksum?: NullableStringFieldUpdateOperationsInput | string | null
    placedCount?: IntFieldUpdateOperationsInput | number
    unplacedCount?: IntFieldUpdateOperationsInput | number
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AllocationRunCreateManyInput = {
    id?: string
    runType: $Enums.AllocationRunType
    status?: $Enums.AllocationRunStatus
    resultChecksum?: string | null
    placedCount?: number
    unplacedCount?: number
    startedAt?: Date | string
    completedAt?: Date | string | null
  }

  export type AllocationRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    runType?: EnumAllocationRunTypeFieldUpdateOperationsInput | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFieldUpdateOperationsInput | $Enums.AllocationRunStatus
    resultChecksum?: NullableStringFieldUpdateOperationsInput | string | null
    placedCount?: IntFieldUpdateOperationsInput | number
    unplacedCount?: IntFieldUpdateOperationsInput | number
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AllocationRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    runType?: EnumAllocationRunTypeFieldUpdateOperationsInput | $Enums.AllocationRunType
    status?: EnumAllocationRunStatusFieldUpdateOperationsInput | $Enums.AllocationRunStatus
    resultChecksum?: NullableStringFieldUpdateOperationsInput | string | null
    placedCount?: IntFieldUpdateOperationsInput | number
    unplacedCount?: IntFieldUpdateOperationsInput | number
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SeatAssignmentCreateInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
    centreShift: CentreShiftCreateNestedOneWithoutAssignmentsInput
  }

  export type SeatAssignmentUncheckedCreateInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    centreShiftId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
  }

  export type SeatAssignmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centreShift?: CentreShiftUpdateOneRequiredWithoutAssignmentsNestedInput
  }

  export type SeatAssignmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    centreShiftId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAssignmentCreateManyInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    centreShiftId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
  }

  export type SeatAssignmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAssignmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    centreShiftId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UnplacedAllocationCreateInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    reasonCode: string
    status?: string
    createdAt?: Date | string
  }

  export type UnplacedAllocationUncheckedCreateInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    reasonCode: string
    status?: string
    createdAt?: Date | string
  }

  export type UnplacedAllocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UnplacedAllocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UnplacedAllocationCreateManyInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    reasonCode: string
    status?: string
    createdAt?: Date | string
  }

  export type UnplacedAllocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UnplacedAllocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardCreateInput = {
    id?: string
    applicantId: string
    activeVersion?: number
    status?: $Enums.AdmitCardStatus
    currentObjectKey?: string | null
    updatedAt?: Date | string
    versions?: AdmitCardVersionCreateNestedManyWithoutAdmitCardInput
  }

  export type AdmitCardUncheckedCreateInput = {
    id?: string
    applicantId: string
    activeVersion?: number
    status?: $Enums.AdmitCardStatus
    currentObjectKey?: string | null
    updatedAt?: Date | string
    versions?: AdmitCardVersionUncheckedCreateNestedManyWithoutAdmitCardInput
  }

  export type AdmitCardUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    versions?: AdmitCardVersionUpdateManyWithoutAdmitCardNestedInput
  }

  export type AdmitCardUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    versions?: AdmitCardVersionUncheckedUpdateManyWithoutAdmitCardNestedInput
  }

  export type AdmitCardCreateManyInput = {
    id?: string
    applicantId: string
    activeVersion?: number
    status?: $Enums.AdmitCardStatus
    currentObjectKey?: string | null
    updatedAt?: Date | string
  }

  export type AdmitCardUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionCreateInput = {
    id?: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
    admitCard: AdmitCardCreateNestedOneWithoutVersionsInput
  }

  export type AdmitCardVersionUncheckedCreateInput = {
    id?: string
    admitCardId: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
  }

  export type AdmitCardVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    admitCard?: AdmitCardUpdateOneRequiredWithoutVersionsNestedInput
  }

  export type AdmitCardVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    admitCardId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionCreateManyInput = {
    id?: string
    admitCardId: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
  }

  export type AdmitCardVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    admitCardId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ApplicantAllocationInputCountOrderByAggregateInput = {
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    eligibleForAllocation?: SortOrder
    appliedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicantAllocationInputMaxOrderByAggregateInput = {
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    eligibleForAllocation?: SortOrder
    appliedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicantAllocationInputMinOrderByAggregateInput = {
    applicantId?: SortOrder
    examCycle?: SortOrder
    prefDistrict1?: SortOrder
    prefDistrict2?: SortOrder
    prefDistrict3?: SortOrder
    needsGroundFloor?: SortOrder
    needsScribe?: SortOrder
    photoObjectKey?: SortOrder
    photoSha256?: SortOrder
    eligibleForAllocation?: SortOrder
    appliedAt?: SortOrder
    updatedAt?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type EnumCentreStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CentreStatus | EnumCentreStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCentreStatusFilter<$PrismaModel> | $Enums.CentreStatus
  }

  export type CentreShiftListRelationFilter = {
    every?: CentreShiftWhereInput
    some?: CentreShiftWhereInput
    none?: CentreShiftWhereInput
  }

  export type CentreShiftOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CentreCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    districtCode?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type CentreMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    districtCode?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type CentreMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    districtCode?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type EnumCentreStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CentreStatus | EnumCentreStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCentreStatusWithAggregatesFilter<$PrismaModel> | $Enums.CentreStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCentreStatusFilter<$PrismaModel>
    _max?: NestedEnumCentreStatusFilter<$PrismaModel>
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

  export type CentreScalarRelationFilter = {
    is?: CentreWhereInput
    isNot?: CentreWhereInput
  }

  export type SeatAssignmentListRelationFilter = {
    every?: SeatAssignmentWhereInput
    some?: SeatAssignmentWhereInput
    none?: SeatAssignmentWhereInput
  }

  export type SeatAssignmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CentreShiftCentreIdShiftIdCompoundUniqueInput = {
    centreId: string
    shiftId: number
  }

  export type CentreShiftCountOrderByAggregateInput = {
    id?: SortOrder
    centreId?: SortOrder
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
    status?: SortOrder
  }

  export type CentreShiftAvgOrderByAggregateInput = {
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
  }

  export type CentreShiftMaxOrderByAggregateInput = {
    id?: SortOrder
    centreId?: SortOrder
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
    status?: SortOrder
  }

  export type CentreShiftMinOrderByAggregateInput = {
    id?: SortOrder
    centreId?: SortOrder
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
    status?: SortOrder
  }

  export type CentreShiftSumOrderByAggregateInput = {
    shiftId?: SortOrder
    totalCapacity?: SortOrder
    groundFloorCapacity?: SortOrder
    scribeCapacity?: SortOrder
    totalAllocated?: SortOrder
    groundFloorAllocated?: SortOrder
    scribeAllocated?: SortOrder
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

  export type EnumAllocationRunTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunType | EnumAllocationRunTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunTypeFilter<$PrismaModel> | $Enums.AllocationRunType
  }

  export type EnumAllocationRunStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunStatus | EnumAllocationRunStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunStatusFilter<$PrismaModel> | $Enums.AllocationRunStatus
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

  export type AllocationRunCountOrderByAggregateInput = {
    id?: SortOrder
    runType?: SortOrder
    status?: SortOrder
    resultChecksum?: SortOrder
    placedCount?: SortOrder
    unplacedCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
  }

  export type AllocationRunAvgOrderByAggregateInput = {
    placedCount?: SortOrder
    unplacedCount?: SortOrder
  }

  export type AllocationRunMaxOrderByAggregateInput = {
    id?: SortOrder
    runType?: SortOrder
    status?: SortOrder
    resultChecksum?: SortOrder
    placedCount?: SortOrder
    unplacedCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
  }

  export type AllocationRunMinOrderByAggregateInput = {
    id?: SortOrder
    runType?: SortOrder
    status?: SortOrder
    resultChecksum?: SortOrder
    placedCount?: SortOrder
    unplacedCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
  }

  export type AllocationRunSumOrderByAggregateInput = {
    placedCount?: SortOrder
    unplacedCount?: SortOrder
  }

  export type EnumAllocationRunTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunType | EnumAllocationRunTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunTypeWithAggregatesFilter<$PrismaModel> | $Enums.AllocationRunType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAllocationRunTypeFilter<$PrismaModel>
    _max?: NestedEnumAllocationRunTypeFilter<$PrismaModel>
  }

  export type EnumAllocationRunStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunStatus | EnumAllocationRunStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunStatusWithAggregatesFilter<$PrismaModel> | $Enums.AllocationRunStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAllocationRunStatusFilter<$PrismaModel>
    _max?: NestedEnumAllocationRunStatusFilter<$PrismaModel>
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

  export type EnumSeatAssignmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAssignmentStatus | EnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel> | $Enums.SeatAssignmentStatus
  }

  export type CentreShiftScalarRelationFilter = {
    is?: CentreShiftWhereInput
    isNot?: CentreShiftWhereInput
  }

  export type SeatAssignmentCountOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    centreShiftId?: SortOrder
    seatNumber?: SortOrder
    isGroundFloor?: SortOrder
    hasScribe?: SortOrder
    status?: SortOrder
    assignedAt?: SortOrder
  }

  export type SeatAssignmentAvgOrderByAggregateInput = {
    seatNumber?: SortOrder
  }

  export type SeatAssignmentMaxOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    centreShiftId?: SortOrder
    seatNumber?: SortOrder
    isGroundFloor?: SortOrder
    hasScribe?: SortOrder
    status?: SortOrder
    assignedAt?: SortOrder
  }

  export type SeatAssignmentMinOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    centreShiftId?: SortOrder
    seatNumber?: SortOrder
    isGroundFloor?: SortOrder
    hasScribe?: SortOrder
    status?: SortOrder
    assignedAt?: SortOrder
  }

  export type SeatAssignmentSumOrderByAggregateInput = {
    seatNumber?: SortOrder
  }

  export type EnumSeatAssignmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAssignmentStatus | EnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAssignmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.SeatAssignmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel>
    _max?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel>
  }

  export type UnplacedAllocationCountOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    reasonCode?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type UnplacedAllocationMaxOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    reasonCode?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type UnplacedAllocationMinOrderByAggregateInput = {
    id?: SortOrder
    allocationRunId?: SortOrder
    applicantId?: SortOrder
    reasonCode?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumAdmitCardStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardStatus | EnumAdmitCardStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardStatusFilter<$PrismaModel> | $Enums.AdmitCardStatus
  }

  export type AdmitCardVersionListRelationFilter = {
    every?: AdmitCardVersionWhereInput
    some?: AdmitCardVersionWhereInput
    none?: AdmitCardVersionWhereInput
  }

  export type AdmitCardVersionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdmitCardCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    activeVersion?: SortOrder
    status?: SortOrder
    currentObjectKey?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdmitCardAvgOrderByAggregateInput = {
    activeVersion?: SortOrder
  }

  export type AdmitCardMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    activeVersion?: SortOrder
    status?: SortOrder
    currentObjectKey?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdmitCardMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    activeVersion?: SortOrder
    status?: SortOrder
    currentObjectKey?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdmitCardSumOrderByAggregateInput = {
    activeVersion?: SortOrder
  }

  export type EnumAdmitCardStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardStatus | EnumAdmitCardStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmitCardStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdmitCardStatusFilter<$PrismaModel>
    _max?: NestedEnumAdmitCardStatusFilter<$PrismaModel>
  }

  export type EnumAdmitCardVersionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardVersionStatus | EnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel> | $Enums.AdmitCardVersionStatus
  }

  export type AdmitCardScalarRelationFilter = {
    is?: AdmitCardWhereInput
    isNot?: AdmitCardWhereInput
  }

  export type AdmitCardVersionApplicantIdVersionNoCompoundUniqueInput = {
    applicantId: string
    versionNo: number
  }

  export type AdmitCardVersionCountOrderByAggregateInput = {
    id?: SortOrder
    admitCardId?: SortOrder
    applicantId?: SortOrder
    versionNo?: SortOrder
    seatAssignmentId?: SortOrder
    photoSha256?: SortOrder
    qrTokenJti?: SortOrder
    objectKey?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type AdmitCardVersionAvgOrderByAggregateInput = {
    versionNo?: SortOrder
  }

  export type AdmitCardVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    admitCardId?: SortOrder
    applicantId?: SortOrder
    versionNo?: SortOrder
    seatAssignmentId?: SortOrder
    photoSha256?: SortOrder
    qrTokenJti?: SortOrder
    objectKey?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type AdmitCardVersionMinOrderByAggregateInput = {
    id?: SortOrder
    admitCardId?: SortOrder
    applicantId?: SortOrder
    versionNo?: SortOrder
    seatAssignmentId?: SortOrder
    photoSha256?: SortOrder
    qrTokenJti?: SortOrder
    objectKey?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type AdmitCardVersionSumOrderByAggregateInput = {
    versionNo?: SortOrder
  }

  export type EnumAdmitCardVersionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardVersionStatus | EnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardVersionStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmitCardVersionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel>
    _max?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel>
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

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type CentreShiftCreateNestedManyWithoutCentreInput = {
    create?: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput> | CentreShiftCreateWithoutCentreInput[] | CentreShiftUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: CentreShiftCreateOrConnectWithoutCentreInput | CentreShiftCreateOrConnectWithoutCentreInput[]
    createMany?: CentreShiftCreateManyCentreInputEnvelope
    connect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
  }

  export type CentreShiftUncheckedCreateNestedManyWithoutCentreInput = {
    create?: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput> | CentreShiftCreateWithoutCentreInput[] | CentreShiftUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: CentreShiftCreateOrConnectWithoutCentreInput | CentreShiftCreateOrConnectWithoutCentreInput[]
    createMany?: CentreShiftCreateManyCentreInputEnvelope
    connect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
  }

  export type EnumCentreStatusFieldUpdateOperationsInput = {
    set?: $Enums.CentreStatus
  }

  export type CentreShiftUpdateManyWithoutCentreNestedInput = {
    create?: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput> | CentreShiftCreateWithoutCentreInput[] | CentreShiftUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: CentreShiftCreateOrConnectWithoutCentreInput | CentreShiftCreateOrConnectWithoutCentreInput[]
    upsert?: CentreShiftUpsertWithWhereUniqueWithoutCentreInput | CentreShiftUpsertWithWhereUniqueWithoutCentreInput[]
    createMany?: CentreShiftCreateManyCentreInputEnvelope
    set?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    disconnect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    delete?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    connect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    update?: CentreShiftUpdateWithWhereUniqueWithoutCentreInput | CentreShiftUpdateWithWhereUniqueWithoutCentreInput[]
    updateMany?: CentreShiftUpdateManyWithWhereWithoutCentreInput | CentreShiftUpdateManyWithWhereWithoutCentreInput[]
    deleteMany?: CentreShiftScalarWhereInput | CentreShiftScalarWhereInput[]
  }

  export type CentreShiftUncheckedUpdateManyWithoutCentreNestedInput = {
    create?: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput> | CentreShiftCreateWithoutCentreInput[] | CentreShiftUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: CentreShiftCreateOrConnectWithoutCentreInput | CentreShiftCreateOrConnectWithoutCentreInput[]
    upsert?: CentreShiftUpsertWithWhereUniqueWithoutCentreInput | CentreShiftUpsertWithWhereUniqueWithoutCentreInput[]
    createMany?: CentreShiftCreateManyCentreInputEnvelope
    set?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    disconnect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    delete?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    connect?: CentreShiftWhereUniqueInput | CentreShiftWhereUniqueInput[]
    update?: CentreShiftUpdateWithWhereUniqueWithoutCentreInput | CentreShiftUpdateWithWhereUniqueWithoutCentreInput[]
    updateMany?: CentreShiftUpdateManyWithWhereWithoutCentreInput | CentreShiftUpdateManyWithWhereWithoutCentreInput[]
    deleteMany?: CentreShiftScalarWhereInput | CentreShiftScalarWhereInput[]
  }

  export type CentreCreateNestedOneWithoutShiftsInput = {
    create?: XOR<CentreCreateWithoutShiftsInput, CentreUncheckedCreateWithoutShiftsInput>
    connectOrCreate?: CentreCreateOrConnectWithoutShiftsInput
    connect?: CentreWhereUniqueInput
  }

  export type SeatAssignmentCreateNestedManyWithoutCentreShiftInput = {
    create?: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput> | SeatAssignmentCreateWithoutCentreShiftInput[] | SeatAssignmentUncheckedCreateWithoutCentreShiftInput[]
    connectOrCreate?: SeatAssignmentCreateOrConnectWithoutCentreShiftInput | SeatAssignmentCreateOrConnectWithoutCentreShiftInput[]
    createMany?: SeatAssignmentCreateManyCentreShiftInputEnvelope
    connect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
  }

  export type SeatAssignmentUncheckedCreateNestedManyWithoutCentreShiftInput = {
    create?: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput> | SeatAssignmentCreateWithoutCentreShiftInput[] | SeatAssignmentUncheckedCreateWithoutCentreShiftInput[]
    connectOrCreate?: SeatAssignmentCreateOrConnectWithoutCentreShiftInput | SeatAssignmentCreateOrConnectWithoutCentreShiftInput[]
    createMany?: SeatAssignmentCreateManyCentreShiftInputEnvelope
    connect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CentreUpdateOneRequiredWithoutShiftsNestedInput = {
    create?: XOR<CentreCreateWithoutShiftsInput, CentreUncheckedCreateWithoutShiftsInput>
    connectOrCreate?: CentreCreateOrConnectWithoutShiftsInput
    upsert?: CentreUpsertWithoutShiftsInput
    connect?: CentreWhereUniqueInput
    update?: XOR<XOR<CentreUpdateToOneWithWhereWithoutShiftsInput, CentreUpdateWithoutShiftsInput>, CentreUncheckedUpdateWithoutShiftsInput>
  }

  export type SeatAssignmentUpdateManyWithoutCentreShiftNestedInput = {
    create?: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput> | SeatAssignmentCreateWithoutCentreShiftInput[] | SeatAssignmentUncheckedCreateWithoutCentreShiftInput[]
    connectOrCreate?: SeatAssignmentCreateOrConnectWithoutCentreShiftInput | SeatAssignmentCreateOrConnectWithoutCentreShiftInput[]
    upsert?: SeatAssignmentUpsertWithWhereUniqueWithoutCentreShiftInput | SeatAssignmentUpsertWithWhereUniqueWithoutCentreShiftInput[]
    createMany?: SeatAssignmentCreateManyCentreShiftInputEnvelope
    set?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    disconnect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    delete?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    connect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    update?: SeatAssignmentUpdateWithWhereUniqueWithoutCentreShiftInput | SeatAssignmentUpdateWithWhereUniqueWithoutCentreShiftInput[]
    updateMany?: SeatAssignmentUpdateManyWithWhereWithoutCentreShiftInput | SeatAssignmentUpdateManyWithWhereWithoutCentreShiftInput[]
    deleteMany?: SeatAssignmentScalarWhereInput | SeatAssignmentScalarWhereInput[]
  }

  export type SeatAssignmentUncheckedUpdateManyWithoutCentreShiftNestedInput = {
    create?: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput> | SeatAssignmentCreateWithoutCentreShiftInput[] | SeatAssignmentUncheckedCreateWithoutCentreShiftInput[]
    connectOrCreate?: SeatAssignmentCreateOrConnectWithoutCentreShiftInput | SeatAssignmentCreateOrConnectWithoutCentreShiftInput[]
    upsert?: SeatAssignmentUpsertWithWhereUniqueWithoutCentreShiftInput | SeatAssignmentUpsertWithWhereUniqueWithoutCentreShiftInput[]
    createMany?: SeatAssignmentCreateManyCentreShiftInputEnvelope
    set?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    disconnect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    delete?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    connect?: SeatAssignmentWhereUniqueInput | SeatAssignmentWhereUniqueInput[]
    update?: SeatAssignmentUpdateWithWhereUniqueWithoutCentreShiftInput | SeatAssignmentUpdateWithWhereUniqueWithoutCentreShiftInput[]
    updateMany?: SeatAssignmentUpdateManyWithWhereWithoutCentreShiftInput | SeatAssignmentUpdateManyWithWhereWithoutCentreShiftInput[]
    deleteMany?: SeatAssignmentScalarWhereInput | SeatAssignmentScalarWhereInput[]
  }

  export type EnumAllocationRunTypeFieldUpdateOperationsInput = {
    set?: $Enums.AllocationRunType
  }

  export type EnumAllocationRunStatusFieldUpdateOperationsInput = {
    set?: $Enums.AllocationRunStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type CentreShiftCreateNestedOneWithoutAssignmentsInput = {
    create?: XOR<CentreShiftCreateWithoutAssignmentsInput, CentreShiftUncheckedCreateWithoutAssignmentsInput>
    connectOrCreate?: CentreShiftCreateOrConnectWithoutAssignmentsInput
    connect?: CentreShiftWhereUniqueInput
  }

  export type EnumSeatAssignmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.SeatAssignmentStatus
  }

  export type CentreShiftUpdateOneRequiredWithoutAssignmentsNestedInput = {
    create?: XOR<CentreShiftCreateWithoutAssignmentsInput, CentreShiftUncheckedCreateWithoutAssignmentsInput>
    connectOrCreate?: CentreShiftCreateOrConnectWithoutAssignmentsInput
    upsert?: CentreShiftUpsertWithoutAssignmentsInput
    connect?: CentreShiftWhereUniqueInput
    update?: XOR<XOR<CentreShiftUpdateToOneWithWhereWithoutAssignmentsInput, CentreShiftUpdateWithoutAssignmentsInput>, CentreShiftUncheckedUpdateWithoutAssignmentsInput>
  }

  export type AdmitCardVersionCreateNestedManyWithoutAdmitCardInput = {
    create?: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput> | AdmitCardVersionCreateWithoutAdmitCardInput[] | AdmitCardVersionUncheckedCreateWithoutAdmitCardInput[]
    connectOrCreate?: AdmitCardVersionCreateOrConnectWithoutAdmitCardInput | AdmitCardVersionCreateOrConnectWithoutAdmitCardInput[]
    createMany?: AdmitCardVersionCreateManyAdmitCardInputEnvelope
    connect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
  }

  export type AdmitCardVersionUncheckedCreateNestedManyWithoutAdmitCardInput = {
    create?: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput> | AdmitCardVersionCreateWithoutAdmitCardInput[] | AdmitCardVersionUncheckedCreateWithoutAdmitCardInput[]
    connectOrCreate?: AdmitCardVersionCreateOrConnectWithoutAdmitCardInput | AdmitCardVersionCreateOrConnectWithoutAdmitCardInput[]
    createMany?: AdmitCardVersionCreateManyAdmitCardInputEnvelope
    connect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
  }

  export type EnumAdmitCardStatusFieldUpdateOperationsInput = {
    set?: $Enums.AdmitCardStatus
  }

  export type AdmitCardVersionUpdateManyWithoutAdmitCardNestedInput = {
    create?: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput> | AdmitCardVersionCreateWithoutAdmitCardInput[] | AdmitCardVersionUncheckedCreateWithoutAdmitCardInput[]
    connectOrCreate?: AdmitCardVersionCreateOrConnectWithoutAdmitCardInput | AdmitCardVersionCreateOrConnectWithoutAdmitCardInput[]
    upsert?: AdmitCardVersionUpsertWithWhereUniqueWithoutAdmitCardInput | AdmitCardVersionUpsertWithWhereUniqueWithoutAdmitCardInput[]
    createMany?: AdmitCardVersionCreateManyAdmitCardInputEnvelope
    set?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    disconnect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    delete?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    connect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    update?: AdmitCardVersionUpdateWithWhereUniqueWithoutAdmitCardInput | AdmitCardVersionUpdateWithWhereUniqueWithoutAdmitCardInput[]
    updateMany?: AdmitCardVersionUpdateManyWithWhereWithoutAdmitCardInput | AdmitCardVersionUpdateManyWithWhereWithoutAdmitCardInput[]
    deleteMany?: AdmitCardVersionScalarWhereInput | AdmitCardVersionScalarWhereInput[]
  }

  export type AdmitCardVersionUncheckedUpdateManyWithoutAdmitCardNestedInput = {
    create?: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput> | AdmitCardVersionCreateWithoutAdmitCardInput[] | AdmitCardVersionUncheckedCreateWithoutAdmitCardInput[]
    connectOrCreate?: AdmitCardVersionCreateOrConnectWithoutAdmitCardInput | AdmitCardVersionCreateOrConnectWithoutAdmitCardInput[]
    upsert?: AdmitCardVersionUpsertWithWhereUniqueWithoutAdmitCardInput | AdmitCardVersionUpsertWithWhereUniqueWithoutAdmitCardInput[]
    createMany?: AdmitCardVersionCreateManyAdmitCardInputEnvelope
    set?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    disconnect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    delete?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    connect?: AdmitCardVersionWhereUniqueInput | AdmitCardVersionWhereUniqueInput[]
    update?: AdmitCardVersionUpdateWithWhereUniqueWithoutAdmitCardInput | AdmitCardVersionUpdateWithWhereUniqueWithoutAdmitCardInput[]
    updateMany?: AdmitCardVersionUpdateManyWithWhereWithoutAdmitCardInput | AdmitCardVersionUpdateManyWithWhereWithoutAdmitCardInput[]
    deleteMany?: AdmitCardVersionScalarWhereInput | AdmitCardVersionScalarWhereInput[]
  }

  export type AdmitCardCreateNestedOneWithoutVersionsInput = {
    create?: XOR<AdmitCardCreateWithoutVersionsInput, AdmitCardUncheckedCreateWithoutVersionsInput>
    connectOrCreate?: AdmitCardCreateOrConnectWithoutVersionsInput
    connect?: AdmitCardWhereUniqueInput
  }

  export type EnumAdmitCardVersionStatusFieldUpdateOperationsInput = {
    set?: $Enums.AdmitCardVersionStatus
  }

  export type AdmitCardUpdateOneRequiredWithoutVersionsNestedInput = {
    create?: XOR<AdmitCardCreateWithoutVersionsInput, AdmitCardUncheckedCreateWithoutVersionsInput>
    connectOrCreate?: AdmitCardCreateOrConnectWithoutVersionsInput
    upsert?: AdmitCardUpsertWithoutVersionsInput
    connect?: AdmitCardWhereUniqueInput
    update?: XOR<XOR<AdmitCardUpdateToOneWithWhereWithoutVersionsInput, AdmitCardUpdateWithoutVersionsInput>, AdmitCardUncheckedUpdateWithoutVersionsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedEnumCentreStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CentreStatus | EnumCentreStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCentreStatusFilter<$PrismaModel> | $Enums.CentreStatus
  }

  export type NestedEnumCentreStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CentreStatus | EnumCentreStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CentreStatus[] | ListEnumCentreStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCentreStatusWithAggregatesFilter<$PrismaModel> | $Enums.CentreStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCentreStatusFilter<$PrismaModel>
    _max?: NestedEnumCentreStatusFilter<$PrismaModel>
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

  export type NestedEnumAllocationRunTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunType | EnumAllocationRunTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunTypeFilter<$PrismaModel> | $Enums.AllocationRunType
  }

  export type NestedEnumAllocationRunStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunStatus | EnumAllocationRunStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunStatusFilter<$PrismaModel> | $Enums.AllocationRunStatus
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

  export type NestedEnumAllocationRunTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunType | EnumAllocationRunTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunType[] | ListEnumAllocationRunTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunTypeWithAggregatesFilter<$PrismaModel> | $Enums.AllocationRunType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAllocationRunTypeFilter<$PrismaModel>
    _max?: NestedEnumAllocationRunTypeFilter<$PrismaModel>
  }

  export type NestedEnumAllocationRunStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllocationRunStatus | EnumAllocationRunStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AllocationRunStatus[] | ListEnumAllocationRunStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAllocationRunStatusWithAggregatesFilter<$PrismaModel> | $Enums.AllocationRunStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAllocationRunStatusFilter<$PrismaModel>
    _max?: NestedEnumAllocationRunStatusFilter<$PrismaModel>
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

  export type NestedEnumSeatAssignmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAssignmentStatus | EnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel> | $Enums.SeatAssignmentStatus
  }

  export type NestedEnumSeatAssignmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAssignmentStatus | EnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAssignmentStatus[] | ListEnumSeatAssignmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAssignmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.SeatAssignmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel>
    _max?: NestedEnumSeatAssignmentStatusFilter<$PrismaModel>
  }

  export type NestedEnumAdmitCardStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardStatus | EnumAdmitCardStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardStatusFilter<$PrismaModel> | $Enums.AdmitCardStatus
  }

  export type NestedEnumAdmitCardStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardStatus | EnumAdmitCardStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardStatus[] | ListEnumAdmitCardStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmitCardStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdmitCardStatusFilter<$PrismaModel>
    _max?: NestedEnumAdmitCardStatusFilter<$PrismaModel>
  }

  export type NestedEnumAdmitCardVersionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardVersionStatus | EnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel> | $Enums.AdmitCardVersionStatus
  }

  export type NestedEnumAdmitCardVersionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmitCardVersionStatus | EnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AdmitCardVersionStatus[] | ListEnumAdmitCardVersionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAdmitCardVersionStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmitCardVersionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel>
    _max?: NestedEnumAdmitCardVersionStatusFilter<$PrismaModel>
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

  export type NestedEnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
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

  export type CentreShiftCreateWithoutCentreInput = {
    id?: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
    assignments?: SeatAssignmentCreateNestedManyWithoutCentreShiftInput
  }

  export type CentreShiftUncheckedCreateWithoutCentreInput = {
    id?: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
    assignments?: SeatAssignmentUncheckedCreateNestedManyWithoutCentreShiftInput
  }

  export type CentreShiftCreateOrConnectWithoutCentreInput = {
    where: CentreShiftWhereUniqueInput
    create: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput>
  }

  export type CentreShiftCreateManyCentreInputEnvelope = {
    data: CentreShiftCreateManyCentreInput | CentreShiftCreateManyCentreInput[]
    skipDuplicates?: boolean
  }

  export type CentreShiftUpsertWithWhereUniqueWithoutCentreInput = {
    where: CentreShiftWhereUniqueInput
    update: XOR<CentreShiftUpdateWithoutCentreInput, CentreShiftUncheckedUpdateWithoutCentreInput>
    create: XOR<CentreShiftCreateWithoutCentreInput, CentreShiftUncheckedCreateWithoutCentreInput>
  }

  export type CentreShiftUpdateWithWhereUniqueWithoutCentreInput = {
    where: CentreShiftWhereUniqueInput
    data: XOR<CentreShiftUpdateWithoutCentreInput, CentreShiftUncheckedUpdateWithoutCentreInput>
  }

  export type CentreShiftUpdateManyWithWhereWithoutCentreInput = {
    where: CentreShiftScalarWhereInput
    data: XOR<CentreShiftUpdateManyMutationInput, CentreShiftUncheckedUpdateManyWithoutCentreInput>
  }

  export type CentreShiftScalarWhereInput = {
    AND?: CentreShiftScalarWhereInput | CentreShiftScalarWhereInput[]
    OR?: CentreShiftScalarWhereInput[]
    NOT?: CentreShiftScalarWhereInput | CentreShiftScalarWhereInput[]
    id?: UuidFilter<"CentreShift"> | string
    centreId?: UuidFilter<"CentreShift"> | string
    shiftId?: IntFilter<"CentreShift"> | number
    totalCapacity?: IntFilter<"CentreShift"> | number
    groundFloorCapacity?: IntFilter<"CentreShift"> | number
    scribeCapacity?: IntFilter<"CentreShift"> | number
    totalAllocated?: IntFilter<"CentreShift"> | number
    groundFloorAllocated?: IntFilter<"CentreShift"> | number
    scribeAllocated?: IntFilter<"CentreShift"> | number
    status?: EnumCentreStatusFilter<"CentreShift"> | $Enums.CentreStatus
  }

  export type CentreCreateWithoutShiftsInput = {
    id?: string
    code: string
    districtCode: string
    name: string
    status?: $Enums.CentreStatus
  }

  export type CentreUncheckedCreateWithoutShiftsInput = {
    id?: string
    code: string
    districtCode: string
    name: string
    status?: $Enums.CentreStatus
  }

  export type CentreCreateOrConnectWithoutShiftsInput = {
    where: CentreWhereUniqueInput
    create: XOR<CentreCreateWithoutShiftsInput, CentreUncheckedCreateWithoutShiftsInput>
  }

  export type SeatAssignmentCreateWithoutCentreShiftInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
  }

  export type SeatAssignmentUncheckedCreateWithoutCentreShiftInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
  }

  export type SeatAssignmentCreateOrConnectWithoutCentreShiftInput = {
    where: SeatAssignmentWhereUniqueInput
    create: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput>
  }

  export type SeatAssignmentCreateManyCentreShiftInputEnvelope = {
    data: SeatAssignmentCreateManyCentreShiftInput | SeatAssignmentCreateManyCentreShiftInput[]
    skipDuplicates?: boolean
  }

  export type CentreUpsertWithoutShiftsInput = {
    update: XOR<CentreUpdateWithoutShiftsInput, CentreUncheckedUpdateWithoutShiftsInput>
    create: XOR<CentreCreateWithoutShiftsInput, CentreUncheckedCreateWithoutShiftsInput>
    where?: CentreWhereInput
  }

  export type CentreUpdateToOneWithWhereWithoutShiftsInput = {
    where?: CentreWhereInput
    data: XOR<CentreUpdateWithoutShiftsInput, CentreUncheckedUpdateWithoutShiftsInput>
  }

  export type CentreUpdateWithoutShiftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type CentreUncheckedUpdateWithoutShiftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    districtCode?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type SeatAssignmentUpsertWithWhereUniqueWithoutCentreShiftInput = {
    where: SeatAssignmentWhereUniqueInput
    update: XOR<SeatAssignmentUpdateWithoutCentreShiftInput, SeatAssignmentUncheckedUpdateWithoutCentreShiftInput>
    create: XOR<SeatAssignmentCreateWithoutCentreShiftInput, SeatAssignmentUncheckedCreateWithoutCentreShiftInput>
  }

  export type SeatAssignmentUpdateWithWhereUniqueWithoutCentreShiftInput = {
    where: SeatAssignmentWhereUniqueInput
    data: XOR<SeatAssignmentUpdateWithoutCentreShiftInput, SeatAssignmentUncheckedUpdateWithoutCentreShiftInput>
  }

  export type SeatAssignmentUpdateManyWithWhereWithoutCentreShiftInput = {
    where: SeatAssignmentScalarWhereInput
    data: XOR<SeatAssignmentUpdateManyMutationInput, SeatAssignmentUncheckedUpdateManyWithoutCentreShiftInput>
  }

  export type SeatAssignmentScalarWhereInput = {
    AND?: SeatAssignmentScalarWhereInput | SeatAssignmentScalarWhereInput[]
    OR?: SeatAssignmentScalarWhereInput[]
    NOT?: SeatAssignmentScalarWhereInput | SeatAssignmentScalarWhereInput[]
    id?: UuidFilter<"SeatAssignment"> | string
    allocationRunId?: UuidFilter<"SeatAssignment"> | string
    applicantId?: UuidFilter<"SeatAssignment"> | string
    centreShiftId?: UuidFilter<"SeatAssignment"> | string
    seatNumber?: IntFilter<"SeatAssignment"> | number
    isGroundFloor?: BoolFilter<"SeatAssignment"> | boolean
    hasScribe?: BoolFilter<"SeatAssignment"> | boolean
    status?: EnumSeatAssignmentStatusFilter<"SeatAssignment"> | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFilter<"SeatAssignment"> | Date | string
  }

  export type CentreShiftCreateWithoutAssignmentsInput = {
    id?: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
    centre: CentreCreateNestedOneWithoutShiftsInput
  }

  export type CentreShiftUncheckedCreateWithoutAssignmentsInput = {
    id?: string
    centreId: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
  }

  export type CentreShiftCreateOrConnectWithoutAssignmentsInput = {
    where: CentreShiftWhereUniqueInput
    create: XOR<CentreShiftCreateWithoutAssignmentsInput, CentreShiftUncheckedCreateWithoutAssignmentsInput>
  }

  export type CentreShiftUpsertWithoutAssignmentsInput = {
    update: XOR<CentreShiftUpdateWithoutAssignmentsInput, CentreShiftUncheckedUpdateWithoutAssignmentsInput>
    create: XOR<CentreShiftCreateWithoutAssignmentsInput, CentreShiftUncheckedCreateWithoutAssignmentsInput>
    where?: CentreShiftWhereInput
  }

  export type CentreShiftUpdateToOneWithWhereWithoutAssignmentsInput = {
    where?: CentreShiftWhereInput
    data: XOR<CentreShiftUpdateWithoutAssignmentsInput, CentreShiftUncheckedUpdateWithoutAssignmentsInput>
  }

  export type CentreShiftUpdateWithoutAssignmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    centre?: CentreUpdateOneRequiredWithoutShiftsNestedInput
  }

  export type CentreShiftUncheckedUpdateWithoutAssignmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type AdmitCardVersionCreateWithoutAdmitCardInput = {
    id?: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
  }

  export type AdmitCardVersionUncheckedCreateWithoutAdmitCardInput = {
    id?: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
  }

  export type AdmitCardVersionCreateOrConnectWithoutAdmitCardInput = {
    where: AdmitCardVersionWhereUniqueInput
    create: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput>
  }

  export type AdmitCardVersionCreateManyAdmitCardInputEnvelope = {
    data: AdmitCardVersionCreateManyAdmitCardInput | AdmitCardVersionCreateManyAdmitCardInput[]
    skipDuplicates?: boolean
  }

  export type AdmitCardVersionUpsertWithWhereUniqueWithoutAdmitCardInput = {
    where: AdmitCardVersionWhereUniqueInput
    update: XOR<AdmitCardVersionUpdateWithoutAdmitCardInput, AdmitCardVersionUncheckedUpdateWithoutAdmitCardInput>
    create: XOR<AdmitCardVersionCreateWithoutAdmitCardInput, AdmitCardVersionUncheckedCreateWithoutAdmitCardInput>
  }

  export type AdmitCardVersionUpdateWithWhereUniqueWithoutAdmitCardInput = {
    where: AdmitCardVersionWhereUniqueInput
    data: XOR<AdmitCardVersionUpdateWithoutAdmitCardInput, AdmitCardVersionUncheckedUpdateWithoutAdmitCardInput>
  }

  export type AdmitCardVersionUpdateManyWithWhereWithoutAdmitCardInput = {
    where: AdmitCardVersionScalarWhereInput
    data: XOR<AdmitCardVersionUpdateManyMutationInput, AdmitCardVersionUncheckedUpdateManyWithoutAdmitCardInput>
  }

  export type AdmitCardVersionScalarWhereInput = {
    AND?: AdmitCardVersionScalarWhereInput | AdmitCardVersionScalarWhereInput[]
    OR?: AdmitCardVersionScalarWhereInput[]
    NOT?: AdmitCardVersionScalarWhereInput | AdmitCardVersionScalarWhereInput[]
    id?: UuidFilter<"AdmitCardVersion"> | string
    admitCardId?: UuidFilter<"AdmitCardVersion"> | string
    applicantId?: UuidFilter<"AdmitCardVersion"> | string
    versionNo?: IntFilter<"AdmitCardVersion"> | number
    seatAssignmentId?: UuidFilter<"AdmitCardVersion"> | string
    photoSha256?: StringFilter<"AdmitCardVersion"> | string
    qrTokenJti?: StringFilter<"AdmitCardVersion"> | string
    objectKey?: StringFilter<"AdmitCardVersion"> | string
    status?: EnumAdmitCardVersionStatusFilter<"AdmitCardVersion"> | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFilter<"AdmitCardVersion"> | Date | string
  }

  export type AdmitCardCreateWithoutVersionsInput = {
    id?: string
    applicantId: string
    activeVersion?: number
    status?: $Enums.AdmitCardStatus
    currentObjectKey?: string | null
    updatedAt?: Date | string
  }

  export type AdmitCardUncheckedCreateWithoutVersionsInput = {
    id?: string
    applicantId: string
    activeVersion?: number
    status?: $Enums.AdmitCardStatus
    currentObjectKey?: string | null
    updatedAt?: Date | string
  }

  export type AdmitCardCreateOrConnectWithoutVersionsInput = {
    where: AdmitCardWhereUniqueInput
    create: XOR<AdmitCardCreateWithoutVersionsInput, AdmitCardUncheckedCreateWithoutVersionsInput>
  }

  export type AdmitCardUpsertWithoutVersionsInput = {
    update: XOR<AdmitCardUpdateWithoutVersionsInput, AdmitCardUncheckedUpdateWithoutVersionsInput>
    create: XOR<AdmitCardCreateWithoutVersionsInput, AdmitCardUncheckedCreateWithoutVersionsInput>
    where?: AdmitCardWhereInput
  }

  export type AdmitCardUpdateToOneWithWhereWithoutVersionsInput = {
    where?: AdmitCardWhereInput
    data: XOR<AdmitCardUpdateWithoutVersionsInput, AdmitCardUncheckedUpdateWithoutVersionsInput>
  }

  export type AdmitCardUpdateWithoutVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardUncheckedUpdateWithoutVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    activeVersion?: IntFieldUpdateOperationsInput | number
    status?: EnumAdmitCardStatusFieldUpdateOperationsInput | $Enums.AdmitCardStatus
    currentObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CentreShiftCreateManyCentreInput = {
    id?: string
    shiftId: number
    totalCapacity: number
    groundFloorCapacity: number
    scribeCapacity: number
    totalAllocated?: number
    groundFloorAllocated?: number
    scribeAllocated?: number
    status?: $Enums.CentreStatus
  }

  export type CentreShiftUpdateWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    assignments?: SeatAssignmentUpdateManyWithoutCentreShiftNestedInput
  }

  export type CentreShiftUncheckedUpdateWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
    assignments?: SeatAssignmentUncheckedUpdateManyWithoutCentreShiftNestedInput
  }

  export type CentreShiftUncheckedUpdateManyWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    totalCapacity?: IntFieldUpdateOperationsInput | number
    groundFloorCapacity?: IntFieldUpdateOperationsInput | number
    scribeCapacity?: IntFieldUpdateOperationsInput | number
    totalAllocated?: IntFieldUpdateOperationsInput | number
    groundFloorAllocated?: IntFieldUpdateOperationsInput | number
    scribeAllocated?: IntFieldUpdateOperationsInput | number
    status?: EnumCentreStatusFieldUpdateOperationsInput | $Enums.CentreStatus
  }

  export type SeatAssignmentCreateManyCentreShiftInput = {
    id?: string
    allocationRunId: string
    applicantId: string
    seatNumber: number
    isGroundFloor: boolean
    hasScribe: boolean
    status?: $Enums.SeatAssignmentStatus
    assignedAt?: Date | string
  }

  export type SeatAssignmentUpdateWithoutCentreShiftInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAssignmentUncheckedUpdateWithoutCentreShiftInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAssignmentUncheckedUpdateManyWithoutCentreShiftInput = {
    id?: StringFieldUpdateOperationsInput | string
    allocationRunId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    seatNumber?: IntFieldUpdateOperationsInput | number
    isGroundFloor?: BoolFieldUpdateOperationsInput | boolean
    hasScribe?: BoolFieldUpdateOperationsInput | boolean
    status?: EnumSeatAssignmentStatusFieldUpdateOperationsInput | $Enums.SeatAssignmentStatus
    assignedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionCreateManyAdmitCardInput = {
    id?: string
    applicantId: string
    versionNo: number
    seatAssignmentId: string
    photoSha256: string
    qrTokenJti: string
    objectKey: string
    status?: $Enums.AdmitCardVersionStatus
    createdAt?: Date | string
  }

  export type AdmitCardVersionUpdateWithoutAdmitCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionUncheckedUpdateWithoutAdmitCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardVersionUncheckedUpdateManyWithoutAdmitCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    seatAssignmentId?: StringFieldUpdateOperationsInput | string
    photoSha256?: StringFieldUpdateOperationsInput | string
    qrTokenJti?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAdmitCardVersionStatusFieldUpdateOperationsInput | $Enums.AdmitCardVersionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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