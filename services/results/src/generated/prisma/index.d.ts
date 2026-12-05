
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
 * Model CandidateResultInput
 * 
 */
export type CandidateResultInput = $Result.DefaultSelection<Prisma.$CandidateResultInputPayload>
/**
 * Model DepartmentPost
 * 
 */
export type DepartmentPost = $Result.DefaultSelection<Prisma.$DepartmentPostPayload>
/**
 * Model ResultPublication
 * 
 */
export type ResultPublication = $Result.DefaultSelection<Prisma.$ResultPublicationPayload>
/**
 * Model ResultRevision
 * 
 */
export type ResultRevision = $Result.DefaultSelection<Prisma.$ResultRevisionPayload>
/**
 * Model MeritEntry
 * 
 */
export type MeritEntry = $Result.DefaultSelection<Prisma.$MeritEntryPayload>
/**
 * Model DepartmentSelection
 * 
 */
export type DepartmentSelection = $Result.DefaultSelection<Prisma.$DepartmentSelectionPayload>
/**
 * Model EventArchive
 * 
 */
export type EventArchive = $Result.DefaultSelection<Prisma.$EventArchivePayload>
/**
 * Model ReplayCheckpoint
 * 
 */
export type ReplayCheckpoint = $Result.DefaultSelection<Prisma.$ReplayCheckpointPayload>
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
  export const PublicationStatus: {
  DRAFT: 'DRAFT',
  PREPARED: 'PREPARED',
  SCHEDULED: 'SCHEDULED',
  PUBLISHED: 'PUBLISHED'
};

export type PublicationStatus = (typeof PublicationStatus)[keyof typeof PublicationStatus]


export const SelectionStatus: {
  SELECTED: 'SELECTED',
  WITHDRAWN_REVISION: 'WITHDRAWN_REVISION'
};

export type SelectionStatus = (typeof SelectionStatus)[keyof typeof SelectionStatus]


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

export type PublicationStatus = $Enums.PublicationStatus

export const PublicationStatus: typeof $Enums.PublicationStatus

export type SelectionStatus = $Enums.SelectionStatus

export const SelectionStatus: typeof $Enums.SelectionStatus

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
 * // Fetch zero or more CandidateResultInputs
 * const candidateResultInputs = await prisma.candidateResultInput.findMany()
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
   * // Fetch zero or more CandidateResultInputs
   * const candidateResultInputs = await prisma.candidateResultInput.findMany()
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
   * `prisma.candidateResultInput`: Exposes CRUD operations for the **CandidateResultInput** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CandidateResultInputs
    * const candidateResultInputs = await prisma.candidateResultInput.findMany()
    * ```
    */
  get candidateResultInput(): Prisma.CandidateResultInputDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.departmentPost`: Exposes CRUD operations for the **DepartmentPost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepartmentPosts
    * const departmentPosts = await prisma.departmentPost.findMany()
    * ```
    */
  get departmentPost(): Prisma.DepartmentPostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resultPublication`: Exposes CRUD operations for the **ResultPublication** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResultPublications
    * const resultPublications = await prisma.resultPublication.findMany()
    * ```
    */
  get resultPublication(): Prisma.ResultPublicationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resultRevision`: Exposes CRUD operations for the **ResultRevision** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResultRevisions
    * const resultRevisions = await prisma.resultRevision.findMany()
    * ```
    */
  get resultRevision(): Prisma.ResultRevisionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.meritEntry`: Exposes CRUD operations for the **MeritEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MeritEntries
    * const meritEntries = await prisma.meritEntry.findMany()
    * ```
    */
  get meritEntry(): Prisma.MeritEntryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.departmentSelection`: Exposes CRUD operations for the **DepartmentSelection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepartmentSelections
    * const departmentSelections = await prisma.departmentSelection.findMany()
    * ```
    */
  get departmentSelection(): Prisma.DepartmentSelectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.eventArchive`: Exposes CRUD operations for the **EventArchive** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EventArchives
    * const eventArchives = await prisma.eventArchive.findMany()
    * ```
    */
  get eventArchive(): Prisma.EventArchiveDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.replayCheckpoint`: Exposes CRUD operations for the **ReplayCheckpoint** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReplayCheckpoints
    * const replayCheckpoints = await prisma.replayCheckpoint.findMany()
    * ```
    */
  get replayCheckpoint(): Prisma.ReplayCheckpointDelegate<ExtArgs, ClientOptions>;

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
    CandidateResultInput: 'CandidateResultInput',
    DepartmentPost: 'DepartmentPost',
    ResultPublication: 'ResultPublication',
    ResultRevision: 'ResultRevision',
    MeritEntry: 'MeritEntry',
    DepartmentSelection: 'DepartmentSelection',
    EventArchive: 'EventArchive',
    ReplayCheckpoint: 'ReplayCheckpoint',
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
      modelProps: "candidateResultInput" | "departmentPost" | "resultPublication" | "resultRevision" | "meritEntry" | "departmentSelection" | "eventArchive" | "replayCheckpoint" | "outboxEvent" | "processedEvent" | "jobDispatch"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      CandidateResultInput: {
        payload: Prisma.$CandidateResultInputPayload<ExtArgs>
        fields: Prisma.CandidateResultInputFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateResultInputFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateResultInputFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          findFirst: {
            args: Prisma.CandidateResultInputFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateResultInputFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          findMany: {
            args: Prisma.CandidateResultInputFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>[]
          }
          create: {
            args: Prisma.CandidateResultInputCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          createMany: {
            args: Prisma.CandidateResultInputCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateResultInputCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>[]
          }
          delete: {
            args: Prisma.CandidateResultInputDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          update: {
            args: Prisma.CandidateResultInputUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          deleteMany: {
            args: Prisma.CandidateResultInputDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateResultInputUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidateResultInputUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>[]
          }
          upsert: {
            args: Prisma.CandidateResultInputUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateResultInputPayload>
          }
          aggregate: {
            args: Prisma.CandidateResultInputAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidateResultInput>
          }
          groupBy: {
            args: Prisma.CandidateResultInputGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateResultInputGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateResultInputCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateResultInputCountAggregateOutputType> | number
          }
        }
      }
      DepartmentPost: {
        payload: Prisma.$DepartmentPostPayload<ExtArgs>
        fields: Prisma.DepartmentPostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartmentPostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartmentPostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          findFirst: {
            args: Prisma.DepartmentPostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartmentPostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          findMany: {
            args: Prisma.DepartmentPostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>[]
          }
          create: {
            args: Prisma.DepartmentPostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          createMany: {
            args: Prisma.DepartmentPostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartmentPostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>[]
          }
          delete: {
            args: Prisma.DepartmentPostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          update: {
            args: Prisma.DepartmentPostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          deleteMany: {
            args: Prisma.DepartmentPostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartmentPostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartmentPostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>[]
          }
          upsert: {
            args: Prisma.DepartmentPostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPostPayload>
          }
          aggregate: {
            args: Prisma.DepartmentPostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartmentPost>
          }
          groupBy: {
            args: Prisma.DepartmentPostGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartmentPostGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartmentPostCountArgs<ExtArgs>
            result: $Utils.Optional<DepartmentPostCountAggregateOutputType> | number
          }
        }
      }
      ResultPublication: {
        payload: Prisma.$ResultPublicationPayload<ExtArgs>
        fields: Prisma.ResultPublicationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResultPublicationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResultPublicationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          findFirst: {
            args: Prisma.ResultPublicationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResultPublicationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          findMany: {
            args: Prisma.ResultPublicationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>[]
          }
          create: {
            args: Prisma.ResultPublicationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          createMany: {
            args: Prisma.ResultPublicationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResultPublicationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>[]
          }
          delete: {
            args: Prisma.ResultPublicationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          update: {
            args: Prisma.ResultPublicationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          deleteMany: {
            args: Prisma.ResultPublicationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResultPublicationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResultPublicationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>[]
          }
          upsert: {
            args: Prisma.ResultPublicationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPublicationPayload>
          }
          aggregate: {
            args: Prisma.ResultPublicationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResultPublication>
          }
          groupBy: {
            args: Prisma.ResultPublicationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResultPublicationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResultPublicationCountArgs<ExtArgs>
            result: $Utils.Optional<ResultPublicationCountAggregateOutputType> | number
          }
        }
      }
      ResultRevision: {
        payload: Prisma.$ResultRevisionPayload<ExtArgs>
        fields: Prisma.ResultRevisionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResultRevisionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResultRevisionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          findFirst: {
            args: Prisma.ResultRevisionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResultRevisionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          findMany: {
            args: Prisma.ResultRevisionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>[]
          }
          create: {
            args: Prisma.ResultRevisionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          createMany: {
            args: Prisma.ResultRevisionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResultRevisionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>[]
          }
          delete: {
            args: Prisma.ResultRevisionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          update: {
            args: Prisma.ResultRevisionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          deleteMany: {
            args: Prisma.ResultRevisionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResultRevisionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResultRevisionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>[]
          }
          upsert: {
            args: Prisma.ResultRevisionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultRevisionPayload>
          }
          aggregate: {
            args: Prisma.ResultRevisionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResultRevision>
          }
          groupBy: {
            args: Prisma.ResultRevisionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResultRevisionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResultRevisionCountArgs<ExtArgs>
            result: $Utils.Optional<ResultRevisionCountAggregateOutputType> | number
          }
        }
      }
      MeritEntry: {
        payload: Prisma.$MeritEntryPayload<ExtArgs>
        fields: Prisma.MeritEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MeritEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MeritEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          findFirst: {
            args: Prisma.MeritEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MeritEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          findMany: {
            args: Prisma.MeritEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>[]
          }
          create: {
            args: Prisma.MeritEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          createMany: {
            args: Prisma.MeritEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MeritEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>[]
          }
          delete: {
            args: Prisma.MeritEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          update: {
            args: Prisma.MeritEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          deleteMany: {
            args: Prisma.MeritEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MeritEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MeritEntryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>[]
          }
          upsert: {
            args: Prisma.MeritEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeritEntryPayload>
          }
          aggregate: {
            args: Prisma.MeritEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMeritEntry>
          }
          groupBy: {
            args: Prisma.MeritEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<MeritEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.MeritEntryCountArgs<ExtArgs>
            result: $Utils.Optional<MeritEntryCountAggregateOutputType> | number
          }
        }
      }
      DepartmentSelection: {
        payload: Prisma.$DepartmentSelectionPayload<ExtArgs>
        fields: Prisma.DepartmentSelectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartmentSelectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartmentSelectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          findFirst: {
            args: Prisma.DepartmentSelectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartmentSelectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          findMany: {
            args: Prisma.DepartmentSelectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>[]
          }
          create: {
            args: Prisma.DepartmentSelectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          createMany: {
            args: Prisma.DepartmentSelectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartmentSelectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>[]
          }
          delete: {
            args: Prisma.DepartmentSelectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          update: {
            args: Prisma.DepartmentSelectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          deleteMany: {
            args: Prisma.DepartmentSelectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartmentSelectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartmentSelectionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>[]
          }
          upsert: {
            args: Prisma.DepartmentSelectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentSelectionPayload>
          }
          aggregate: {
            args: Prisma.DepartmentSelectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartmentSelection>
          }
          groupBy: {
            args: Prisma.DepartmentSelectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartmentSelectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartmentSelectionCountArgs<ExtArgs>
            result: $Utils.Optional<DepartmentSelectionCountAggregateOutputType> | number
          }
        }
      }
      EventArchive: {
        payload: Prisma.$EventArchivePayload<ExtArgs>
        fields: Prisma.EventArchiveFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EventArchiveFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EventArchiveFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          findFirst: {
            args: Prisma.EventArchiveFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EventArchiveFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          findMany: {
            args: Prisma.EventArchiveFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>[]
          }
          create: {
            args: Prisma.EventArchiveCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          createMany: {
            args: Prisma.EventArchiveCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EventArchiveCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>[]
          }
          delete: {
            args: Prisma.EventArchiveDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          update: {
            args: Prisma.EventArchiveUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          deleteMany: {
            args: Prisma.EventArchiveDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EventArchiveUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EventArchiveUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>[]
          }
          upsert: {
            args: Prisma.EventArchiveUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventArchivePayload>
          }
          aggregate: {
            args: Prisma.EventArchiveAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEventArchive>
          }
          groupBy: {
            args: Prisma.EventArchiveGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventArchiveGroupByOutputType>[]
          }
          count: {
            args: Prisma.EventArchiveCountArgs<ExtArgs>
            result: $Utils.Optional<EventArchiveCountAggregateOutputType> | number
          }
        }
      }
      ReplayCheckpoint: {
        payload: Prisma.$ReplayCheckpointPayload<ExtArgs>
        fields: Prisma.ReplayCheckpointFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReplayCheckpointFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReplayCheckpointFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          findFirst: {
            args: Prisma.ReplayCheckpointFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReplayCheckpointFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          findMany: {
            args: Prisma.ReplayCheckpointFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>[]
          }
          create: {
            args: Prisma.ReplayCheckpointCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          createMany: {
            args: Prisma.ReplayCheckpointCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReplayCheckpointCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>[]
          }
          delete: {
            args: Prisma.ReplayCheckpointDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          update: {
            args: Prisma.ReplayCheckpointUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          deleteMany: {
            args: Prisma.ReplayCheckpointDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReplayCheckpointUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReplayCheckpointUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>[]
          }
          upsert: {
            args: Prisma.ReplayCheckpointUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReplayCheckpointPayload>
          }
          aggregate: {
            args: Prisma.ReplayCheckpointAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReplayCheckpoint>
          }
          groupBy: {
            args: Prisma.ReplayCheckpointGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReplayCheckpointGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReplayCheckpointCountArgs<ExtArgs>
            result: $Utils.Optional<ReplayCheckpointCountAggregateOutputType> | number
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
    candidateResultInput?: CandidateResultInputOmit
    departmentPost?: DepartmentPostOmit
    resultPublication?: ResultPublicationOmit
    resultRevision?: ResultRevisionOmit
    meritEntry?: MeritEntryOmit
    departmentSelection?: DepartmentSelectionOmit
    eventArchive?: EventArchiveOmit
    replayCheckpoint?: ReplayCheckpointOmit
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
   * Models
   */

  /**
   * Model CandidateResultInput
   */

  export type AggregateCandidateResultInput = {
    _count: CandidateResultInputCountAggregateOutputType | null
    _avg: CandidateResultInputAvgAggregateOutputType | null
    _sum: CandidateResultInputSumAggregateOutputType | null
    _min: CandidateResultInputMinAggregateOutputType | null
    _max: CandidateResultInputMaxAggregateOutputType | null
  }

  export type CandidateResultInputAvgAggregateOutputType = {
    shiftId: number | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    wrongCount: number | null
  }

  export type CandidateResultInputSumAggregateOutputType = {
    shiftId: number | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    wrongCount: number | null
  }

  export type CandidateResultInputMinAggregateOutputType = {
    applicantId: string | null
    fullName: string | null
    dob: Date | null
    shiftId: number | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    wrongCount: number | null
    disposition: string | null
    updatedAt: Date | null
  }

  export type CandidateResultInputMaxAggregateOutputType = {
    applicantId: string | null
    fullName: string | null
    dob: Date | null
    shiftId: number | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    wrongCount: number | null
    disposition: string | null
    updatedAt: Date | null
  }

  export type CandidateResultInputCountAggregateOutputType = {
    applicantId: number
    fullName: number
    dob: number
    deptPreferences: number
    shiftId: number
    rawScore: number
    normalisedScore: number
    wrongCount: number
    disposition: number
    scoreLineageJson: number
    updatedAt: number
    _all: number
  }


  export type CandidateResultInputAvgAggregateInputType = {
    shiftId?: true
    rawScore?: true
    normalisedScore?: true
    wrongCount?: true
  }

  export type CandidateResultInputSumAggregateInputType = {
    shiftId?: true
    rawScore?: true
    normalisedScore?: true
    wrongCount?: true
  }

  export type CandidateResultInputMinAggregateInputType = {
    applicantId?: true
    fullName?: true
    dob?: true
    shiftId?: true
    rawScore?: true
    normalisedScore?: true
    wrongCount?: true
    disposition?: true
    updatedAt?: true
  }

  export type CandidateResultInputMaxAggregateInputType = {
    applicantId?: true
    fullName?: true
    dob?: true
    shiftId?: true
    rawScore?: true
    normalisedScore?: true
    wrongCount?: true
    disposition?: true
    updatedAt?: true
  }

  export type CandidateResultInputCountAggregateInputType = {
    applicantId?: true
    fullName?: true
    dob?: true
    deptPreferences?: true
    shiftId?: true
    rawScore?: true
    normalisedScore?: true
    wrongCount?: true
    disposition?: true
    scoreLineageJson?: true
    updatedAt?: true
    _all?: true
  }

  export type CandidateResultInputAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateResultInput to aggregate.
     */
    where?: CandidateResultInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateResultInputs to fetch.
     */
    orderBy?: CandidateResultInputOrderByWithRelationInput | CandidateResultInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateResultInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateResultInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateResultInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CandidateResultInputs
    **/
    _count?: true | CandidateResultInputCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidateResultInputAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidateResultInputSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateResultInputMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateResultInputMaxAggregateInputType
  }

  export type GetCandidateResultInputAggregateType<T extends CandidateResultInputAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidateResultInput]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidateResultInput[P]>
      : GetScalarType<T[P], AggregateCandidateResultInput[P]>
  }




  export type CandidateResultInputGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateResultInputWhereInput
    orderBy?: CandidateResultInputOrderByWithAggregationInput | CandidateResultInputOrderByWithAggregationInput[]
    by: CandidateResultInputScalarFieldEnum[] | CandidateResultInputScalarFieldEnum
    having?: CandidateResultInputScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateResultInputCountAggregateInputType | true
    _avg?: CandidateResultInputAvgAggregateInputType
    _sum?: CandidateResultInputSumAggregateInputType
    _min?: CandidateResultInputMinAggregateInputType
    _max?: CandidateResultInputMaxAggregateInputType
  }

  export type CandidateResultInputGroupByOutputType = {
    applicantId: string
    fullName: string | null
    dob: Date
    deptPreferences: JsonValue
    shiftId: number | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    wrongCount: number | null
    disposition: string | null
    scoreLineageJson: JsonValue | null
    updatedAt: Date
    _count: CandidateResultInputCountAggregateOutputType | null
    _avg: CandidateResultInputAvgAggregateOutputType | null
    _sum: CandidateResultInputSumAggregateOutputType | null
    _min: CandidateResultInputMinAggregateOutputType | null
    _max: CandidateResultInputMaxAggregateOutputType | null
  }

  type GetCandidateResultInputGroupByPayload<T extends CandidateResultInputGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateResultInputGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateResultInputGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateResultInputGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateResultInputGroupByOutputType[P]>
        }
      >
    >


  export type CandidateResultInputSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    fullName?: boolean
    dob?: boolean
    deptPreferences?: boolean
    shiftId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    wrongCount?: boolean
    disposition?: boolean
    scoreLineageJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateResultInput"]>

  export type CandidateResultInputSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    fullName?: boolean
    dob?: boolean
    deptPreferences?: boolean
    shiftId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    wrongCount?: boolean
    disposition?: boolean
    scoreLineageJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateResultInput"]>

  export type CandidateResultInputSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    fullName?: boolean
    dob?: boolean
    deptPreferences?: boolean
    shiftId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    wrongCount?: boolean
    disposition?: boolean
    scoreLineageJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateResultInput"]>

  export type CandidateResultInputSelectScalar = {
    applicantId?: boolean
    fullName?: boolean
    dob?: boolean
    deptPreferences?: boolean
    shiftId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    wrongCount?: boolean
    disposition?: boolean
    scoreLineageJson?: boolean
    updatedAt?: boolean
  }

  export type CandidateResultInputOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"applicantId" | "fullName" | "dob" | "deptPreferences" | "shiftId" | "rawScore" | "normalisedScore" | "wrongCount" | "disposition" | "scoreLineageJson" | "updatedAt", ExtArgs["result"]["candidateResultInput"]>

  export type $CandidateResultInputPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CandidateResultInput"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      applicantId: string
      fullName: string | null
      dob: Date
      deptPreferences: Prisma.JsonValue
      shiftId: number | null
      rawScore: Prisma.Decimal | null
      normalisedScore: Prisma.Decimal | null
      wrongCount: number | null
      disposition: string | null
      scoreLineageJson: Prisma.JsonValue | null
      updatedAt: Date
    }, ExtArgs["result"]["candidateResultInput"]>
    composites: {}
  }

  type CandidateResultInputGetPayload<S extends boolean | null | undefined | CandidateResultInputDefaultArgs> = $Result.GetResult<Prisma.$CandidateResultInputPayload, S>

  type CandidateResultInputCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidateResultInputFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidateResultInputCountAggregateInputType | true
    }

  export interface CandidateResultInputDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CandidateResultInput'], meta: { name: 'CandidateResultInput' } }
    /**
     * Find zero or one CandidateResultInput that matches the filter.
     * @param {CandidateResultInputFindUniqueArgs} args - Arguments to find a CandidateResultInput
     * @example
     * // Get one CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateResultInputFindUniqueArgs>(args: SelectSubset<T, CandidateResultInputFindUniqueArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CandidateResultInput that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidateResultInputFindUniqueOrThrowArgs} args - Arguments to find a CandidateResultInput
     * @example
     * // Get one CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateResultInputFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateResultInputFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateResultInput that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputFindFirstArgs} args - Arguments to find a CandidateResultInput
     * @example
     * // Get one CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateResultInputFindFirstArgs>(args?: SelectSubset<T, CandidateResultInputFindFirstArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateResultInput that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputFindFirstOrThrowArgs} args - Arguments to find a CandidateResultInput
     * @example
     * // Get one CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateResultInputFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateResultInputFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CandidateResultInputs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CandidateResultInputs
     * const candidateResultInputs = await prisma.candidateResultInput.findMany()
     * 
     * // Get first 10 CandidateResultInputs
     * const candidateResultInputs = await prisma.candidateResultInput.findMany({ take: 10 })
     * 
     * // Only select the `applicantId`
     * const candidateResultInputWithApplicantIdOnly = await prisma.candidateResultInput.findMany({ select: { applicantId: true } })
     * 
     */
    findMany<T extends CandidateResultInputFindManyArgs>(args?: SelectSubset<T, CandidateResultInputFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CandidateResultInput.
     * @param {CandidateResultInputCreateArgs} args - Arguments to create a CandidateResultInput.
     * @example
     * // Create one CandidateResultInput
     * const CandidateResultInput = await prisma.candidateResultInput.create({
     *   data: {
     *     // ... data to create a CandidateResultInput
     *   }
     * })
     * 
     */
    create<T extends CandidateResultInputCreateArgs>(args: SelectSubset<T, CandidateResultInputCreateArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CandidateResultInputs.
     * @param {CandidateResultInputCreateManyArgs} args - Arguments to create many CandidateResultInputs.
     * @example
     * // Create many CandidateResultInputs
     * const candidateResultInput = await prisma.candidateResultInput.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateResultInputCreateManyArgs>(args?: SelectSubset<T, CandidateResultInputCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CandidateResultInputs and returns the data saved in the database.
     * @param {CandidateResultInputCreateManyAndReturnArgs} args - Arguments to create many CandidateResultInputs.
     * @example
     * // Create many CandidateResultInputs
     * const candidateResultInput = await prisma.candidateResultInput.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CandidateResultInputs and only return the `applicantId`
     * const candidateResultInputWithApplicantIdOnly = await prisma.candidateResultInput.createManyAndReturn({
     *   select: { applicantId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateResultInputCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateResultInputCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CandidateResultInput.
     * @param {CandidateResultInputDeleteArgs} args - Arguments to delete one CandidateResultInput.
     * @example
     * // Delete one CandidateResultInput
     * const CandidateResultInput = await prisma.candidateResultInput.delete({
     *   where: {
     *     // ... filter to delete one CandidateResultInput
     *   }
     * })
     * 
     */
    delete<T extends CandidateResultInputDeleteArgs>(args: SelectSubset<T, CandidateResultInputDeleteArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CandidateResultInput.
     * @param {CandidateResultInputUpdateArgs} args - Arguments to update one CandidateResultInput.
     * @example
     * // Update one CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateResultInputUpdateArgs>(args: SelectSubset<T, CandidateResultInputUpdateArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CandidateResultInputs.
     * @param {CandidateResultInputDeleteManyArgs} args - Arguments to filter CandidateResultInputs to delete.
     * @example
     * // Delete a few CandidateResultInputs
     * const { count } = await prisma.candidateResultInput.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateResultInputDeleteManyArgs>(args?: SelectSubset<T, CandidateResultInputDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateResultInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CandidateResultInputs
     * const candidateResultInput = await prisma.candidateResultInput.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateResultInputUpdateManyArgs>(args: SelectSubset<T, CandidateResultInputUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateResultInputs and returns the data updated in the database.
     * @param {CandidateResultInputUpdateManyAndReturnArgs} args - Arguments to update many CandidateResultInputs.
     * @example
     * // Update many CandidateResultInputs
     * const candidateResultInput = await prisma.candidateResultInput.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CandidateResultInputs and only return the `applicantId`
     * const candidateResultInputWithApplicantIdOnly = await prisma.candidateResultInput.updateManyAndReturn({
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
    updateManyAndReturn<T extends CandidateResultInputUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidateResultInputUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CandidateResultInput.
     * @param {CandidateResultInputUpsertArgs} args - Arguments to update or create a CandidateResultInput.
     * @example
     * // Update or create a CandidateResultInput
     * const candidateResultInput = await prisma.candidateResultInput.upsert({
     *   create: {
     *     // ... data to create a CandidateResultInput
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CandidateResultInput we want to update
     *   }
     * })
     */
    upsert<T extends CandidateResultInputUpsertArgs>(args: SelectSubset<T, CandidateResultInputUpsertArgs<ExtArgs>>): Prisma__CandidateResultInputClient<$Result.GetResult<Prisma.$CandidateResultInputPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CandidateResultInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputCountArgs} args - Arguments to filter CandidateResultInputs to count.
     * @example
     * // Count the number of CandidateResultInputs
     * const count = await prisma.candidateResultInput.count({
     *   where: {
     *     // ... the filter for the CandidateResultInputs we want to count
     *   }
     * })
    **/
    count<T extends CandidateResultInputCountArgs>(
      args?: Subset<T, CandidateResultInputCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateResultInputCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CandidateResultInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CandidateResultInputAggregateArgs>(args: Subset<T, CandidateResultInputAggregateArgs>): Prisma.PrismaPromise<GetCandidateResultInputAggregateType<T>>

    /**
     * Group by CandidateResultInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateResultInputGroupByArgs} args - Group by arguments.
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
      T extends CandidateResultInputGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateResultInputGroupByArgs['orderBy'] }
        : { orderBy?: CandidateResultInputGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CandidateResultInputGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateResultInputGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CandidateResultInput model
   */
  readonly fields: CandidateResultInputFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CandidateResultInput.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateResultInputClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the CandidateResultInput model
   */
  interface CandidateResultInputFieldRefs {
    readonly applicantId: FieldRef<"CandidateResultInput", 'String'>
    readonly fullName: FieldRef<"CandidateResultInput", 'String'>
    readonly dob: FieldRef<"CandidateResultInput", 'DateTime'>
    readonly deptPreferences: FieldRef<"CandidateResultInput", 'Json'>
    readonly shiftId: FieldRef<"CandidateResultInput", 'Int'>
    readonly rawScore: FieldRef<"CandidateResultInput", 'Decimal'>
    readonly normalisedScore: FieldRef<"CandidateResultInput", 'Decimal'>
    readonly wrongCount: FieldRef<"CandidateResultInput", 'Int'>
    readonly disposition: FieldRef<"CandidateResultInput", 'String'>
    readonly scoreLineageJson: FieldRef<"CandidateResultInput", 'Json'>
    readonly updatedAt: FieldRef<"CandidateResultInput", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CandidateResultInput findUnique
   */
  export type CandidateResultInputFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter, which CandidateResultInput to fetch.
     */
    where: CandidateResultInputWhereUniqueInput
  }

  /**
   * CandidateResultInput findUniqueOrThrow
   */
  export type CandidateResultInputFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter, which CandidateResultInput to fetch.
     */
    where: CandidateResultInputWhereUniqueInput
  }

  /**
   * CandidateResultInput findFirst
   */
  export type CandidateResultInputFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter, which CandidateResultInput to fetch.
     */
    where?: CandidateResultInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateResultInputs to fetch.
     */
    orderBy?: CandidateResultInputOrderByWithRelationInput | CandidateResultInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateResultInputs.
     */
    cursor?: CandidateResultInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateResultInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateResultInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateResultInputs.
     */
    distinct?: CandidateResultInputScalarFieldEnum | CandidateResultInputScalarFieldEnum[]
  }

  /**
   * CandidateResultInput findFirstOrThrow
   */
  export type CandidateResultInputFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter, which CandidateResultInput to fetch.
     */
    where?: CandidateResultInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateResultInputs to fetch.
     */
    orderBy?: CandidateResultInputOrderByWithRelationInput | CandidateResultInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateResultInputs.
     */
    cursor?: CandidateResultInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateResultInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateResultInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateResultInputs.
     */
    distinct?: CandidateResultInputScalarFieldEnum | CandidateResultInputScalarFieldEnum[]
  }

  /**
   * CandidateResultInput findMany
   */
  export type CandidateResultInputFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter, which CandidateResultInputs to fetch.
     */
    where?: CandidateResultInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateResultInputs to fetch.
     */
    orderBy?: CandidateResultInputOrderByWithRelationInput | CandidateResultInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CandidateResultInputs.
     */
    cursor?: CandidateResultInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateResultInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateResultInputs.
     */
    skip?: number
    distinct?: CandidateResultInputScalarFieldEnum | CandidateResultInputScalarFieldEnum[]
  }

  /**
   * CandidateResultInput create
   */
  export type CandidateResultInputCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * The data needed to create a CandidateResultInput.
     */
    data: XOR<CandidateResultInputCreateInput, CandidateResultInputUncheckedCreateInput>
  }

  /**
   * CandidateResultInput createMany
   */
  export type CandidateResultInputCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CandidateResultInputs.
     */
    data: CandidateResultInputCreateManyInput | CandidateResultInputCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateResultInput createManyAndReturn
   */
  export type CandidateResultInputCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * The data used to create many CandidateResultInputs.
     */
    data: CandidateResultInputCreateManyInput | CandidateResultInputCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateResultInput update
   */
  export type CandidateResultInputUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * The data needed to update a CandidateResultInput.
     */
    data: XOR<CandidateResultInputUpdateInput, CandidateResultInputUncheckedUpdateInput>
    /**
     * Choose, which CandidateResultInput to update.
     */
    where: CandidateResultInputWhereUniqueInput
  }

  /**
   * CandidateResultInput updateMany
   */
  export type CandidateResultInputUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CandidateResultInputs.
     */
    data: XOR<CandidateResultInputUpdateManyMutationInput, CandidateResultInputUncheckedUpdateManyInput>
    /**
     * Filter which CandidateResultInputs to update
     */
    where?: CandidateResultInputWhereInput
    /**
     * Limit how many CandidateResultInputs to update.
     */
    limit?: number
  }

  /**
   * CandidateResultInput updateManyAndReturn
   */
  export type CandidateResultInputUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * The data used to update CandidateResultInputs.
     */
    data: XOR<CandidateResultInputUpdateManyMutationInput, CandidateResultInputUncheckedUpdateManyInput>
    /**
     * Filter which CandidateResultInputs to update
     */
    where?: CandidateResultInputWhereInput
    /**
     * Limit how many CandidateResultInputs to update.
     */
    limit?: number
  }

  /**
   * CandidateResultInput upsert
   */
  export type CandidateResultInputUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * The filter to search for the CandidateResultInput to update in case it exists.
     */
    where: CandidateResultInputWhereUniqueInput
    /**
     * In case the CandidateResultInput found by the `where` argument doesn't exist, create a new CandidateResultInput with this data.
     */
    create: XOR<CandidateResultInputCreateInput, CandidateResultInputUncheckedCreateInput>
    /**
     * In case the CandidateResultInput was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateResultInputUpdateInput, CandidateResultInputUncheckedUpdateInput>
  }

  /**
   * CandidateResultInput delete
   */
  export type CandidateResultInputDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
    /**
     * Filter which CandidateResultInput to delete.
     */
    where: CandidateResultInputWhereUniqueInput
  }

  /**
   * CandidateResultInput deleteMany
   */
  export type CandidateResultInputDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateResultInputs to delete
     */
    where?: CandidateResultInputWhereInput
    /**
     * Limit how many CandidateResultInputs to delete.
     */
    limit?: number
  }

  /**
   * CandidateResultInput without action
   */
  export type CandidateResultInputDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateResultInput
     */
    select?: CandidateResultInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateResultInput
     */
    omit?: CandidateResultInputOmit<ExtArgs> | null
  }


  /**
   * Model DepartmentPost
   */

  export type AggregateDepartmentPost = {
    _count: DepartmentPostCountAggregateOutputType | null
    _avg: DepartmentPostAvgAggregateOutputType | null
    _sum: DepartmentPostSumAggregateOutputType | null
    _min: DepartmentPostMinAggregateOutputType | null
    _max: DepartmentPostMaxAggregateOutputType | null
  }

  export type DepartmentPostAvgAggregateOutputType = {
    quotaCount: number | null
  }

  export type DepartmentPostSumAggregateOutputType = {
    quotaCount: number | null
  }

  export type DepartmentPostMinAggregateOutputType = {
    departmentId: string | null
    departmentName: string | null
    quotaCount: number | null
  }

  export type DepartmentPostMaxAggregateOutputType = {
    departmentId: string | null
    departmentName: string | null
    quotaCount: number | null
  }

  export type DepartmentPostCountAggregateOutputType = {
    departmentId: number
    departmentName: number
    quotaCount: number
    _all: number
  }


  export type DepartmentPostAvgAggregateInputType = {
    quotaCount?: true
  }

  export type DepartmentPostSumAggregateInputType = {
    quotaCount?: true
  }

  export type DepartmentPostMinAggregateInputType = {
    departmentId?: true
    departmentName?: true
    quotaCount?: true
  }

  export type DepartmentPostMaxAggregateInputType = {
    departmentId?: true
    departmentName?: true
    quotaCount?: true
  }

  export type DepartmentPostCountAggregateInputType = {
    departmentId?: true
    departmentName?: true
    quotaCount?: true
    _all?: true
  }

  export type DepartmentPostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentPost to aggregate.
     */
    where?: DepartmentPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentPosts to fetch.
     */
    orderBy?: DepartmentPostOrderByWithRelationInput | DepartmentPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartmentPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepartmentPosts
    **/
    _count?: true | DepartmentPostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepartmentPostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepartmentPostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentPostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentPostMaxAggregateInputType
  }

  export type GetDepartmentPostAggregateType<T extends DepartmentPostAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartmentPost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartmentPost[P]>
      : GetScalarType<T[P], AggregateDepartmentPost[P]>
  }




  export type DepartmentPostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentPostWhereInput
    orderBy?: DepartmentPostOrderByWithAggregationInput | DepartmentPostOrderByWithAggregationInput[]
    by: DepartmentPostScalarFieldEnum[] | DepartmentPostScalarFieldEnum
    having?: DepartmentPostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartmentPostCountAggregateInputType | true
    _avg?: DepartmentPostAvgAggregateInputType
    _sum?: DepartmentPostSumAggregateInputType
    _min?: DepartmentPostMinAggregateInputType
    _max?: DepartmentPostMaxAggregateInputType
  }

  export type DepartmentPostGroupByOutputType = {
    departmentId: string
    departmentName: string
    quotaCount: number
    _count: DepartmentPostCountAggregateOutputType | null
    _avg: DepartmentPostAvgAggregateOutputType | null
    _sum: DepartmentPostSumAggregateOutputType | null
    _min: DepartmentPostMinAggregateOutputType | null
    _max: DepartmentPostMaxAggregateOutputType | null
  }

  type GetDepartmentPostGroupByPayload<T extends DepartmentPostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartmentPostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartmentPostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartmentPostGroupByOutputType[P]>
            : GetScalarType<T[P], DepartmentPostGroupByOutputType[P]>
        }
      >
    >


  export type DepartmentPostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    departmentName?: boolean
    quotaCount?: boolean
  }, ExtArgs["result"]["departmentPost"]>

  export type DepartmentPostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    departmentName?: boolean
    quotaCount?: boolean
  }, ExtArgs["result"]["departmentPost"]>

  export type DepartmentPostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    departmentName?: boolean
    quotaCount?: boolean
  }, ExtArgs["result"]["departmentPost"]>

  export type DepartmentPostSelectScalar = {
    departmentId?: boolean
    departmentName?: boolean
    quotaCount?: boolean
  }

  export type DepartmentPostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"departmentId" | "departmentName" | "quotaCount", ExtArgs["result"]["departmentPost"]>

  export type $DepartmentPostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepartmentPost"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      departmentId: string
      departmentName: string
      quotaCount: number
    }, ExtArgs["result"]["departmentPost"]>
    composites: {}
  }

  type DepartmentPostGetPayload<S extends boolean | null | undefined | DepartmentPostDefaultArgs> = $Result.GetResult<Prisma.$DepartmentPostPayload, S>

  type DepartmentPostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartmentPostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartmentPostCountAggregateInputType | true
    }

  export interface DepartmentPostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepartmentPost'], meta: { name: 'DepartmentPost' } }
    /**
     * Find zero or one DepartmentPost that matches the filter.
     * @param {DepartmentPostFindUniqueArgs} args - Arguments to find a DepartmentPost
     * @example
     * // Get one DepartmentPost
     * const departmentPost = await prisma.departmentPost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentPostFindUniqueArgs>(args: SelectSubset<T, DepartmentPostFindUniqueArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepartmentPost that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentPostFindUniqueOrThrowArgs} args - Arguments to find a DepartmentPost
     * @example
     * // Get one DepartmentPost
     * const departmentPost = await prisma.departmentPost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentPostFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartmentPostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentPost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostFindFirstArgs} args - Arguments to find a DepartmentPost
     * @example
     * // Get one DepartmentPost
     * const departmentPost = await prisma.departmentPost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentPostFindFirstArgs>(args?: SelectSubset<T, DepartmentPostFindFirstArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentPost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostFindFirstOrThrowArgs} args - Arguments to find a DepartmentPost
     * @example
     * // Get one DepartmentPost
     * const departmentPost = await prisma.departmentPost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentPostFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartmentPostFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepartmentPosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepartmentPosts
     * const departmentPosts = await prisma.departmentPost.findMany()
     * 
     * // Get first 10 DepartmentPosts
     * const departmentPosts = await prisma.departmentPost.findMany({ take: 10 })
     * 
     * // Only select the `departmentId`
     * const departmentPostWithDepartmentIdOnly = await prisma.departmentPost.findMany({ select: { departmentId: true } })
     * 
     */
    findMany<T extends DepartmentPostFindManyArgs>(args?: SelectSubset<T, DepartmentPostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepartmentPost.
     * @param {DepartmentPostCreateArgs} args - Arguments to create a DepartmentPost.
     * @example
     * // Create one DepartmentPost
     * const DepartmentPost = await prisma.departmentPost.create({
     *   data: {
     *     // ... data to create a DepartmentPost
     *   }
     * })
     * 
     */
    create<T extends DepartmentPostCreateArgs>(args: SelectSubset<T, DepartmentPostCreateArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepartmentPosts.
     * @param {DepartmentPostCreateManyArgs} args - Arguments to create many DepartmentPosts.
     * @example
     * // Create many DepartmentPosts
     * const departmentPost = await prisma.departmentPost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartmentPostCreateManyArgs>(args?: SelectSubset<T, DepartmentPostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepartmentPosts and returns the data saved in the database.
     * @param {DepartmentPostCreateManyAndReturnArgs} args - Arguments to create many DepartmentPosts.
     * @example
     * // Create many DepartmentPosts
     * const departmentPost = await prisma.departmentPost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepartmentPosts and only return the `departmentId`
     * const departmentPostWithDepartmentIdOnly = await prisma.departmentPost.createManyAndReturn({
     *   select: { departmentId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartmentPostCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartmentPostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepartmentPost.
     * @param {DepartmentPostDeleteArgs} args - Arguments to delete one DepartmentPost.
     * @example
     * // Delete one DepartmentPost
     * const DepartmentPost = await prisma.departmentPost.delete({
     *   where: {
     *     // ... filter to delete one DepartmentPost
     *   }
     * })
     * 
     */
    delete<T extends DepartmentPostDeleteArgs>(args: SelectSubset<T, DepartmentPostDeleteArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepartmentPost.
     * @param {DepartmentPostUpdateArgs} args - Arguments to update one DepartmentPost.
     * @example
     * // Update one DepartmentPost
     * const departmentPost = await prisma.departmentPost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartmentPostUpdateArgs>(args: SelectSubset<T, DepartmentPostUpdateArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepartmentPosts.
     * @param {DepartmentPostDeleteManyArgs} args - Arguments to filter DepartmentPosts to delete.
     * @example
     * // Delete a few DepartmentPosts
     * const { count } = await prisma.departmentPost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartmentPostDeleteManyArgs>(args?: SelectSubset<T, DepartmentPostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepartmentPosts
     * const departmentPost = await prisma.departmentPost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartmentPostUpdateManyArgs>(args: SelectSubset<T, DepartmentPostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentPosts and returns the data updated in the database.
     * @param {DepartmentPostUpdateManyAndReturnArgs} args - Arguments to update many DepartmentPosts.
     * @example
     * // Update many DepartmentPosts
     * const departmentPost = await prisma.departmentPost.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepartmentPosts and only return the `departmentId`
     * const departmentPostWithDepartmentIdOnly = await prisma.departmentPost.updateManyAndReturn({
     *   select: { departmentId: true },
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
    updateManyAndReturn<T extends DepartmentPostUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartmentPostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepartmentPost.
     * @param {DepartmentPostUpsertArgs} args - Arguments to update or create a DepartmentPost.
     * @example
     * // Update or create a DepartmentPost
     * const departmentPost = await prisma.departmentPost.upsert({
     *   create: {
     *     // ... data to create a DepartmentPost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepartmentPost we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentPostUpsertArgs>(args: SelectSubset<T, DepartmentPostUpsertArgs<ExtArgs>>): Prisma__DepartmentPostClient<$Result.GetResult<Prisma.$DepartmentPostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepartmentPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostCountArgs} args - Arguments to filter DepartmentPosts to count.
     * @example
     * // Count the number of DepartmentPosts
     * const count = await prisma.departmentPost.count({
     *   where: {
     *     // ... the filter for the DepartmentPosts we want to count
     *   }
     * })
    **/
    count<T extends DepartmentPostCountArgs>(
      args?: Subset<T, DepartmentPostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartmentPostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepartmentPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentPostAggregateArgs>(args: Subset<T, DepartmentPostAggregateArgs>): Prisma.PrismaPromise<GetDepartmentPostAggregateType<T>>

    /**
     * Group by DepartmentPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentPostGroupByArgs} args - Group by arguments.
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
      T extends DepartmentPostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartmentPostGroupByArgs['orderBy'] }
        : { orderBy?: DepartmentPostGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DepartmentPostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepartmentPost model
   */
  readonly fields: DepartmentPostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepartmentPost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartmentPostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the DepartmentPost model
   */
  interface DepartmentPostFieldRefs {
    readonly departmentId: FieldRef<"DepartmentPost", 'String'>
    readonly departmentName: FieldRef<"DepartmentPost", 'String'>
    readonly quotaCount: FieldRef<"DepartmentPost", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * DepartmentPost findUnique
   */
  export type DepartmentPostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentPost to fetch.
     */
    where: DepartmentPostWhereUniqueInput
  }

  /**
   * DepartmentPost findUniqueOrThrow
   */
  export type DepartmentPostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentPost to fetch.
     */
    where: DepartmentPostWhereUniqueInput
  }

  /**
   * DepartmentPost findFirst
   */
  export type DepartmentPostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentPost to fetch.
     */
    where?: DepartmentPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentPosts to fetch.
     */
    orderBy?: DepartmentPostOrderByWithRelationInput | DepartmentPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentPosts.
     */
    cursor?: DepartmentPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentPosts.
     */
    distinct?: DepartmentPostScalarFieldEnum | DepartmentPostScalarFieldEnum[]
  }

  /**
   * DepartmentPost findFirstOrThrow
   */
  export type DepartmentPostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentPost to fetch.
     */
    where?: DepartmentPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentPosts to fetch.
     */
    orderBy?: DepartmentPostOrderByWithRelationInput | DepartmentPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentPosts.
     */
    cursor?: DepartmentPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentPosts.
     */
    distinct?: DepartmentPostScalarFieldEnum | DepartmentPostScalarFieldEnum[]
  }

  /**
   * DepartmentPost findMany
   */
  export type DepartmentPostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentPosts to fetch.
     */
    where?: DepartmentPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentPosts to fetch.
     */
    orderBy?: DepartmentPostOrderByWithRelationInput | DepartmentPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepartmentPosts.
     */
    cursor?: DepartmentPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentPosts.
     */
    skip?: number
    distinct?: DepartmentPostScalarFieldEnum | DepartmentPostScalarFieldEnum[]
  }

  /**
   * DepartmentPost create
   */
  export type DepartmentPostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * The data needed to create a DepartmentPost.
     */
    data: XOR<DepartmentPostCreateInput, DepartmentPostUncheckedCreateInput>
  }

  /**
   * DepartmentPost createMany
   */
  export type DepartmentPostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepartmentPosts.
     */
    data: DepartmentPostCreateManyInput | DepartmentPostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentPost createManyAndReturn
   */
  export type DepartmentPostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * The data used to create many DepartmentPosts.
     */
    data: DepartmentPostCreateManyInput | DepartmentPostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentPost update
   */
  export type DepartmentPostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * The data needed to update a DepartmentPost.
     */
    data: XOR<DepartmentPostUpdateInput, DepartmentPostUncheckedUpdateInput>
    /**
     * Choose, which DepartmentPost to update.
     */
    where: DepartmentPostWhereUniqueInput
  }

  /**
   * DepartmentPost updateMany
   */
  export type DepartmentPostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepartmentPosts.
     */
    data: XOR<DepartmentPostUpdateManyMutationInput, DepartmentPostUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentPosts to update
     */
    where?: DepartmentPostWhereInput
    /**
     * Limit how many DepartmentPosts to update.
     */
    limit?: number
  }

  /**
   * DepartmentPost updateManyAndReturn
   */
  export type DepartmentPostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * The data used to update DepartmentPosts.
     */
    data: XOR<DepartmentPostUpdateManyMutationInput, DepartmentPostUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentPosts to update
     */
    where?: DepartmentPostWhereInput
    /**
     * Limit how many DepartmentPosts to update.
     */
    limit?: number
  }

  /**
   * DepartmentPost upsert
   */
  export type DepartmentPostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * The filter to search for the DepartmentPost to update in case it exists.
     */
    where: DepartmentPostWhereUniqueInput
    /**
     * In case the DepartmentPost found by the `where` argument doesn't exist, create a new DepartmentPost with this data.
     */
    create: XOR<DepartmentPostCreateInput, DepartmentPostUncheckedCreateInput>
    /**
     * In case the DepartmentPost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartmentPostUpdateInput, DepartmentPostUncheckedUpdateInput>
  }

  /**
   * DepartmentPost delete
   */
  export type DepartmentPostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
    /**
     * Filter which DepartmentPost to delete.
     */
    where: DepartmentPostWhereUniqueInput
  }

  /**
   * DepartmentPost deleteMany
   */
  export type DepartmentPostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentPosts to delete
     */
    where?: DepartmentPostWhereInput
    /**
     * Limit how many DepartmentPosts to delete.
     */
    limit?: number
  }

  /**
   * DepartmentPost without action
   */
  export type DepartmentPostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentPost
     */
    select?: DepartmentPostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentPost
     */
    omit?: DepartmentPostOmit<ExtArgs> | null
  }


  /**
   * Model ResultPublication
   */

  export type AggregateResultPublication = {
    _count: ResultPublicationCountAggregateOutputType | null
    _avg: ResultPublicationAvgAggregateOutputType | null
    _sum: ResultPublicationSumAggregateOutputType | null
    _min: ResultPublicationMinAggregateOutputType | null
    _max: ResultPublicationMaxAggregateOutputType | null
  }

  export type ResultPublicationAvgAggregateOutputType = {
    id: number | null
    preparedRevision: number | null
    scheduledRevision: number | null
    activeRevision: number | null
  }

  export type ResultPublicationSumAggregateOutputType = {
    id: number | null
    preparedRevision: number | null
    scheduledRevision: number | null
    activeRevision: number | null
  }

  export type ResultPublicationMinAggregateOutputType = {
    id: number | null
    status: $Enums.PublicationStatus | null
    preparedRevision: number | null
    scheduledRevision: number | null
    activeRevision: number | null
    scheduledPublishedAt: Date | null
    publishedAt: Date | null
    completenessVerified: boolean | null
    updatedAt: Date | null
  }

  export type ResultPublicationMaxAggregateOutputType = {
    id: number | null
    status: $Enums.PublicationStatus | null
    preparedRevision: number | null
    scheduledRevision: number | null
    activeRevision: number | null
    scheduledPublishedAt: Date | null
    publishedAt: Date | null
    completenessVerified: boolean | null
    updatedAt: Date | null
  }

  export type ResultPublicationCountAggregateOutputType = {
    id: number
    status: number
    preparedRevision: number
    scheduledRevision: number
    activeRevision: number
    scheduledPublishedAt: number
    publishedAt: number
    completenessVerified: number
    updatedAt: number
    _all: number
  }


  export type ResultPublicationAvgAggregateInputType = {
    id?: true
    preparedRevision?: true
    scheduledRevision?: true
    activeRevision?: true
  }

  export type ResultPublicationSumAggregateInputType = {
    id?: true
    preparedRevision?: true
    scheduledRevision?: true
    activeRevision?: true
  }

  export type ResultPublicationMinAggregateInputType = {
    id?: true
    status?: true
    preparedRevision?: true
    scheduledRevision?: true
    activeRevision?: true
    scheduledPublishedAt?: true
    publishedAt?: true
    completenessVerified?: true
    updatedAt?: true
  }

  export type ResultPublicationMaxAggregateInputType = {
    id?: true
    status?: true
    preparedRevision?: true
    scheduledRevision?: true
    activeRevision?: true
    scheduledPublishedAt?: true
    publishedAt?: true
    completenessVerified?: true
    updatedAt?: true
  }

  export type ResultPublicationCountAggregateInputType = {
    id?: true
    status?: true
    preparedRevision?: true
    scheduledRevision?: true
    activeRevision?: true
    scheduledPublishedAt?: true
    publishedAt?: true
    completenessVerified?: true
    updatedAt?: true
    _all?: true
  }

  export type ResultPublicationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResultPublication to aggregate.
     */
    where?: ResultPublicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultPublications to fetch.
     */
    orderBy?: ResultPublicationOrderByWithRelationInput | ResultPublicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResultPublicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultPublications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultPublications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResultPublications
    **/
    _count?: true | ResultPublicationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResultPublicationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResultPublicationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResultPublicationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResultPublicationMaxAggregateInputType
  }

  export type GetResultPublicationAggregateType<T extends ResultPublicationAggregateArgs> = {
        [P in keyof T & keyof AggregateResultPublication]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResultPublication[P]>
      : GetScalarType<T[P], AggregateResultPublication[P]>
  }




  export type ResultPublicationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultPublicationWhereInput
    orderBy?: ResultPublicationOrderByWithAggregationInput | ResultPublicationOrderByWithAggregationInput[]
    by: ResultPublicationScalarFieldEnum[] | ResultPublicationScalarFieldEnum
    having?: ResultPublicationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResultPublicationCountAggregateInputType | true
    _avg?: ResultPublicationAvgAggregateInputType
    _sum?: ResultPublicationSumAggregateInputType
    _min?: ResultPublicationMinAggregateInputType
    _max?: ResultPublicationMaxAggregateInputType
  }

  export type ResultPublicationGroupByOutputType = {
    id: number
    status: $Enums.PublicationStatus
    preparedRevision: number
    scheduledRevision: number
    activeRevision: number
    scheduledPublishedAt: Date | null
    publishedAt: Date | null
    completenessVerified: boolean
    updatedAt: Date
    _count: ResultPublicationCountAggregateOutputType | null
    _avg: ResultPublicationAvgAggregateOutputType | null
    _sum: ResultPublicationSumAggregateOutputType | null
    _min: ResultPublicationMinAggregateOutputType | null
    _max: ResultPublicationMaxAggregateOutputType | null
  }

  type GetResultPublicationGroupByPayload<T extends ResultPublicationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResultPublicationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResultPublicationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResultPublicationGroupByOutputType[P]>
            : GetScalarType<T[P], ResultPublicationGroupByOutputType[P]>
        }
      >
    >


  export type ResultPublicationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    preparedRevision?: boolean
    scheduledRevision?: boolean
    activeRevision?: boolean
    scheduledPublishedAt?: boolean
    publishedAt?: boolean
    completenessVerified?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["resultPublication"]>

  export type ResultPublicationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    preparedRevision?: boolean
    scheduledRevision?: boolean
    activeRevision?: boolean
    scheduledPublishedAt?: boolean
    publishedAt?: boolean
    completenessVerified?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["resultPublication"]>

  export type ResultPublicationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    preparedRevision?: boolean
    scheduledRevision?: boolean
    activeRevision?: boolean
    scheduledPublishedAt?: boolean
    publishedAt?: boolean
    completenessVerified?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["resultPublication"]>

  export type ResultPublicationSelectScalar = {
    id?: boolean
    status?: boolean
    preparedRevision?: boolean
    scheduledRevision?: boolean
    activeRevision?: boolean
    scheduledPublishedAt?: boolean
    publishedAt?: boolean
    completenessVerified?: boolean
    updatedAt?: boolean
  }

  export type ResultPublicationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "status" | "preparedRevision" | "scheduledRevision" | "activeRevision" | "scheduledPublishedAt" | "publishedAt" | "completenessVerified" | "updatedAt", ExtArgs["result"]["resultPublication"]>

  export type $ResultPublicationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResultPublication"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      status: $Enums.PublicationStatus
      preparedRevision: number
      scheduledRevision: number
      activeRevision: number
      scheduledPublishedAt: Date | null
      publishedAt: Date | null
      completenessVerified: boolean
      updatedAt: Date
    }, ExtArgs["result"]["resultPublication"]>
    composites: {}
  }

  type ResultPublicationGetPayload<S extends boolean | null | undefined | ResultPublicationDefaultArgs> = $Result.GetResult<Prisma.$ResultPublicationPayload, S>

  type ResultPublicationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResultPublicationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResultPublicationCountAggregateInputType | true
    }

  export interface ResultPublicationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResultPublication'], meta: { name: 'ResultPublication' } }
    /**
     * Find zero or one ResultPublication that matches the filter.
     * @param {ResultPublicationFindUniqueArgs} args - Arguments to find a ResultPublication
     * @example
     * // Get one ResultPublication
     * const resultPublication = await prisma.resultPublication.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResultPublicationFindUniqueArgs>(args: SelectSubset<T, ResultPublicationFindUniqueArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResultPublication that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResultPublicationFindUniqueOrThrowArgs} args - Arguments to find a ResultPublication
     * @example
     * // Get one ResultPublication
     * const resultPublication = await prisma.resultPublication.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResultPublicationFindUniqueOrThrowArgs>(args: SelectSubset<T, ResultPublicationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResultPublication that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationFindFirstArgs} args - Arguments to find a ResultPublication
     * @example
     * // Get one ResultPublication
     * const resultPublication = await prisma.resultPublication.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResultPublicationFindFirstArgs>(args?: SelectSubset<T, ResultPublicationFindFirstArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResultPublication that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationFindFirstOrThrowArgs} args - Arguments to find a ResultPublication
     * @example
     * // Get one ResultPublication
     * const resultPublication = await prisma.resultPublication.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResultPublicationFindFirstOrThrowArgs>(args?: SelectSubset<T, ResultPublicationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResultPublications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResultPublications
     * const resultPublications = await prisma.resultPublication.findMany()
     * 
     * // Get first 10 ResultPublications
     * const resultPublications = await prisma.resultPublication.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resultPublicationWithIdOnly = await prisma.resultPublication.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResultPublicationFindManyArgs>(args?: SelectSubset<T, ResultPublicationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResultPublication.
     * @param {ResultPublicationCreateArgs} args - Arguments to create a ResultPublication.
     * @example
     * // Create one ResultPublication
     * const ResultPublication = await prisma.resultPublication.create({
     *   data: {
     *     // ... data to create a ResultPublication
     *   }
     * })
     * 
     */
    create<T extends ResultPublicationCreateArgs>(args: SelectSubset<T, ResultPublicationCreateArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResultPublications.
     * @param {ResultPublicationCreateManyArgs} args - Arguments to create many ResultPublications.
     * @example
     * // Create many ResultPublications
     * const resultPublication = await prisma.resultPublication.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResultPublicationCreateManyArgs>(args?: SelectSubset<T, ResultPublicationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResultPublications and returns the data saved in the database.
     * @param {ResultPublicationCreateManyAndReturnArgs} args - Arguments to create many ResultPublications.
     * @example
     * // Create many ResultPublications
     * const resultPublication = await prisma.resultPublication.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResultPublications and only return the `id`
     * const resultPublicationWithIdOnly = await prisma.resultPublication.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResultPublicationCreateManyAndReturnArgs>(args?: SelectSubset<T, ResultPublicationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResultPublication.
     * @param {ResultPublicationDeleteArgs} args - Arguments to delete one ResultPublication.
     * @example
     * // Delete one ResultPublication
     * const ResultPublication = await prisma.resultPublication.delete({
     *   where: {
     *     // ... filter to delete one ResultPublication
     *   }
     * })
     * 
     */
    delete<T extends ResultPublicationDeleteArgs>(args: SelectSubset<T, ResultPublicationDeleteArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResultPublication.
     * @param {ResultPublicationUpdateArgs} args - Arguments to update one ResultPublication.
     * @example
     * // Update one ResultPublication
     * const resultPublication = await prisma.resultPublication.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResultPublicationUpdateArgs>(args: SelectSubset<T, ResultPublicationUpdateArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResultPublications.
     * @param {ResultPublicationDeleteManyArgs} args - Arguments to filter ResultPublications to delete.
     * @example
     * // Delete a few ResultPublications
     * const { count } = await prisma.resultPublication.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResultPublicationDeleteManyArgs>(args?: SelectSubset<T, ResultPublicationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResultPublications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResultPublications
     * const resultPublication = await prisma.resultPublication.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResultPublicationUpdateManyArgs>(args: SelectSubset<T, ResultPublicationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResultPublications and returns the data updated in the database.
     * @param {ResultPublicationUpdateManyAndReturnArgs} args - Arguments to update many ResultPublications.
     * @example
     * // Update many ResultPublications
     * const resultPublication = await prisma.resultPublication.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResultPublications and only return the `id`
     * const resultPublicationWithIdOnly = await prisma.resultPublication.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResultPublicationUpdateManyAndReturnArgs>(args: SelectSubset<T, ResultPublicationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResultPublication.
     * @param {ResultPublicationUpsertArgs} args - Arguments to update or create a ResultPublication.
     * @example
     * // Update or create a ResultPublication
     * const resultPublication = await prisma.resultPublication.upsert({
     *   create: {
     *     // ... data to create a ResultPublication
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResultPublication we want to update
     *   }
     * })
     */
    upsert<T extends ResultPublicationUpsertArgs>(args: SelectSubset<T, ResultPublicationUpsertArgs<ExtArgs>>): Prisma__ResultPublicationClient<$Result.GetResult<Prisma.$ResultPublicationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResultPublications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationCountArgs} args - Arguments to filter ResultPublications to count.
     * @example
     * // Count the number of ResultPublications
     * const count = await prisma.resultPublication.count({
     *   where: {
     *     // ... the filter for the ResultPublications we want to count
     *   }
     * })
    **/
    count<T extends ResultPublicationCountArgs>(
      args?: Subset<T, ResultPublicationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResultPublicationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResultPublication.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResultPublicationAggregateArgs>(args: Subset<T, ResultPublicationAggregateArgs>): Prisma.PrismaPromise<GetResultPublicationAggregateType<T>>

    /**
     * Group by ResultPublication.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultPublicationGroupByArgs} args - Group by arguments.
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
      T extends ResultPublicationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResultPublicationGroupByArgs['orderBy'] }
        : { orderBy?: ResultPublicationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResultPublicationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResultPublicationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResultPublication model
   */
  readonly fields: ResultPublicationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResultPublication.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResultPublicationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ResultPublication model
   */
  interface ResultPublicationFieldRefs {
    readonly id: FieldRef<"ResultPublication", 'Int'>
    readonly status: FieldRef<"ResultPublication", 'PublicationStatus'>
    readonly preparedRevision: FieldRef<"ResultPublication", 'Int'>
    readonly scheduledRevision: FieldRef<"ResultPublication", 'Int'>
    readonly activeRevision: FieldRef<"ResultPublication", 'Int'>
    readonly scheduledPublishedAt: FieldRef<"ResultPublication", 'DateTime'>
    readonly publishedAt: FieldRef<"ResultPublication", 'DateTime'>
    readonly completenessVerified: FieldRef<"ResultPublication", 'Boolean'>
    readonly updatedAt: FieldRef<"ResultPublication", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResultPublication findUnique
   */
  export type ResultPublicationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter, which ResultPublication to fetch.
     */
    where: ResultPublicationWhereUniqueInput
  }

  /**
   * ResultPublication findUniqueOrThrow
   */
  export type ResultPublicationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter, which ResultPublication to fetch.
     */
    where: ResultPublicationWhereUniqueInput
  }

  /**
   * ResultPublication findFirst
   */
  export type ResultPublicationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter, which ResultPublication to fetch.
     */
    where?: ResultPublicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultPublications to fetch.
     */
    orderBy?: ResultPublicationOrderByWithRelationInput | ResultPublicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResultPublications.
     */
    cursor?: ResultPublicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultPublications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultPublications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResultPublications.
     */
    distinct?: ResultPublicationScalarFieldEnum | ResultPublicationScalarFieldEnum[]
  }

  /**
   * ResultPublication findFirstOrThrow
   */
  export type ResultPublicationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter, which ResultPublication to fetch.
     */
    where?: ResultPublicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultPublications to fetch.
     */
    orderBy?: ResultPublicationOrderByWithRelationInput | ResultPublicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResultPublications.
     */
    cursor?: ResultPublicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultPublications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultPublications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResultPublications.
     */
    distinct?: ResultPublicationScalarFieldEnum | ResultPublicationScalarFieldEnum[]
  }

  /**
   * ResultPublication findMany
   */
  export type ResultPublicationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter, which ResultPublications to fetch.
     */
    where?: ResultPublicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultPublications to fetch.
     */
    orderBy?: ResultPublicationOrderByWithRelationInput | ResultPublicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResultPublications.
     */
    cursor?: ResultPublicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultPublications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultPublications.
     */
    skip?: number
    distinct?: ResultPublicationScalarFieldEnum | ResultPublicationScalarFieldEnum[]
  }

  /**
   * ResultPublication create
   */
  export type ResultPublicationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * The data needed to create a ResultPublication.
     */
    data: XOR<ResultPublicationCreateInput, ResultPublicationUncheckedCreateInput>
  }

  /**
   * ResultPublication createMany
   */
  export type ResultPublicationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResultPublications.
     */
    data: ResultPublicationCreateManyInput | ResultPublicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResultPublication createManyAndReturn
   */
  export type ResultPublicationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * The data used to create many ResultPublications.
     */
    data: ResultPublicationCreateManyInput | ResultPublicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResultPublication update
   */
  export type ResultPublicationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * The data needed to update a ResultPublication.
     */
    data: XOR<ResultPublicationUpdateInput, ResultPublicationUncheckedUpdateInput>
    /**
     * Choose, which ResultPublication to update.
     */
    where: ResultPublicationWhereUniqueInput
  }

  /**
   * ResultPublication updateMany
   */
  export type ResultPublicationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResultPublications.
     */
    data: XOR<ResultPublicationUpdateManyMutationInput, ResultPublicationUncheckedUpdateManyInput>
    /**
     * Filter which ResultPublications to update
     */
    where?: ResultPublicationWhereInput
    /**
     * Limit how many ResultPublications to update.
     */
    limit?: number
  }

  /**
   * ResultPublication updateManyAndReturn
   */
  export type ResultPublicationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * The data used to update ResultPublications.
     */
    data: XOR<ResultPublicationUpdateManyMutationInput, ResultPublicationUncheckedUpdateManyInput>
    /**
     * Filter which ResultPublications to update
     */
    where?: ResultPublicationWhereInput
    /**
     * Limit how many ResultPublications to update.
     */
    limit?: number
  }

  /**
   * ResultPublication upsert
   */
  export type ResultPublicationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * The filter to search for the ResultPublication to update in case it exists.
     */
    where: ResultPublicationWhereUniqueInput
    /**
     * In case the ResultPublication found by the `where` argument doesn't exist, create a new ResultPublication with this data.
     */
    create: XOR<ResultPublicationCreateInput, ResultPublicationUncheckedCreateInput>
    /**
     * In case the ResultPublication was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResultPublicationUpdateInput, ResultPublicationUncheckedUpdateInput>
  }

  /**
   * ResultPublication delete
   */
  export type ResultPublicationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
    /**
     * Filter which ResultPublication to delete.
     */
    where: ResultPublicationWhereUniqueInput
  }

  /**
   * ResultPublication deleteMany
   */
  export type ResultPublicationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResultPublications to delete
     */
    where?: ResultPublicationWhereInput
    /**
     * Limit how many ResultPublications to delete.
     */
    limit?: number
  }

  /**
   * ResultPublication without action
   */
  export type ResultPublicationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultPublication
     */
    select?: ResultPublicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultPublication
     */
    omit?: ResultPublicationOmit<ExtArgs> | null
  }


  /**
   * Model ResultRevision
   */

  export type AggregateResultRevision = {
    _count: ResultRevisionCountAggregateOutputType | null
    _avg: ResultRevisionAvgAggregateOutputType | null
    _sum: ResultRevisionSumAggregateOutputType | null
    _min: ResultRevisionMinAggregateOutputType | null
    _max: ResultRevisionMaxAggregateOutputType | null
  }

  export type ResultRevisionAvgAggregateOutputType = {
    revisionNumber: number | null
  }

  export type ResultRevisionSumAggregateOutputType = {
    revisionNumber: number | null
  }

  export type ResultRevisionMinAggregateOutputType = {
    revisionNumber: number | null
    normalisationVerId: string | null
    reasonCode: string | null
    explanation: string | null
    meritChecksum: string | null
    publishedAt: Date | null
    createdAt: Date | null
  }

  export type ResultRevisionMaxAggregateOutputType = {
    revisionNumber: number | null
    normalisationVerId: string | null
    reasonCode: string | null
    explanation: string | null
    meritChecksum: string | null
    publishedAt: Date | null
    createdAt: Date | null
  }

  export type ResultRevisionCountAggregateOutputType = {
    revisionNumber: number
    answerKeyVersionMap: number
    normalisationVerId: number
    reasonCode: number
    explanation: number
    meritChecksum: number
    publishedAt: number
    createdAt: number
    _all: number
  }


  export type ResultRevisionAvgAggregateInputType = {
    revisionNumber?: true
  }

  export type ResultRevisionSumAggregateInputType = {
    revisionNumber?: true
  }

  export type ResultRevisionMinAggregateInputType = {
    revisionNumber?: true
    normalisationVerId?: true
    reasonCode?: true
    explanation?: true
    meritChecksum?: true
    publishedAt?: true
    createdAt?: true
  }

  export type ResultRevisionMaxAggregateInputType = {
    revisionNumber?: true
    normalisationVerId?: true
    reasonCode?: true
    explanation?: true
    meritChecksum?: true
    publishedAt?: true
    createdAt?: true
  }

  export type ResultRevisionCountAggregateInputType = {
    revisionNumber?: true
    answerKeyVersionMap?: true
    normalisationVerId?: true
    reasonCode?: true
    explanation?: true
    meritChecksum?: true
    publishedAt?: true
    createdAt?: true
    _all?: true
  }

  export type ResultRevisionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResultRevision to aggregate.
     */
    where?: ResultRevisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultRevisions to fetch.
     */
    orderBy?: ResultRevisionOrderByWithRelationInput | ResultRevisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResultRevisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultRevisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultRevisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResultRevisions
    **/
    _count?: true | ResultRevisionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResultRevisionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResultRevisionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResultRevisionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResultRevisionMaxAggregateInputType
  }

  export type GetResultRevisionAggregateType<T extends ResultRevisionAggregateArgs> = {
        [P in keyof T & keyof AggregateResultRevision]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResultRevision[P]>
      : GetScalarType<T[P], AggregateResultRevision[P]>
  }




  export type ResultRevisionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultRevisionWhereInput
    orderBy?: ResultRevisionOrderByWithAggregationInput | ResultRevisionOrderByWithAggregationInput[]
    by: ResultRevisionScalarFieldEnum[] | ResultRevisionScalarFieldEnum
    having?: ResultRevisionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResultRevisionCountAggregateInputType | true
    _avg?: ResultRevisionAvgAggregateInputType
    _sum?: ResultRevisionSumAggregateInputType
    _min?: ResultRevisionMinAggregateInputType
    _max?: ResultRevisionMaxAggregateInputType
  }

  export type ResultRevisionGroupByOutputType = {
    revisionNumber: number
    answerKeyVersionMap: JsonValue
    normalisationVerId: string
    reasonCode: string
    explanation: string
    meritChecksum: string
    publishedAt: Date | null
    createdAt: Date
    _count: ResultRevisionCountAggregateOutputType | null
    _avg: ResultRevisionAvgAggregateOutputType | null
    _sum: ResultRevisionSumAggregateOutputType | null
    _min: ResultRevisionMinAggregateOutputType | null
    _max: ResultRevisionMaxAggregateOutputType | null
  }

  type GetResultRevisionGroupByPayload<T extends ResultRevisionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResultRevisionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResultRevisionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResultRevisionGroupByOutputType[P]>
            : GetScalarType<T[P], ResultRevisionGroupByOutputType[P]>
        }
      >
    >


  export type ResultRevisionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    answerKeyVersionMap?: boolean
    normalisationVerId?: boolean
    reasonCode?: boolean
    explanation?: boolean
    meritChecksum?: boolean
    publishedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resultRevision"]>

  export type ResultRevisionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    answerKeyVersionMap?: boolean
    normalisationVerId?: boolean
    reasonCode?: boolean
    explanation?: boolean
    meritChecksum?: boolean
    publishedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resultRevision"]>

  export type ResultRevisionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    answerKeyVersionMap?: boolean
    normalisationVerId?: boolean
    reasonCode?: boolean
    explanation?: boolean
    meritChecksum?: boolean
    publishedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resultRevision"]>

  export type ResultRevisionSelectScalar = {
    revisionNumber?: boolean
    answerKeyVersionMap?: boolean
    normalisationVerId?: boolean
    reasonCode?: boolean
    explanation?: boolean
    meritChecksum?: boolean
    publishedAt?: boolean
    createdAt?: boolean
  }

  export type ResultRevisionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"revisionNumber" | "answerKeyVersionMap" | "normalisationVerId" | "reasonCode" | "explanation" | "meritChecksum" | "publishedAt" | "createdAt", ExtArgs["result"]["resultRevision"]>

  export type $ResultRevisionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResultRevision"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      revisionNumber: number
      answerKeyVersionMap: Prisma.JsonValue
      normalisationVerId: string
      reasonCode: string
      explanation: string
      meritChecksum: string
      publishedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["resultRevision"]>
    composites: {}
  }

  type ResultRevisionGetPayload<S extends boolean | null | undefined | ResultRevisionDefaultArgs> = $Result.GetResult<Prisma.$ResultRevisionPayload, S>

  type ResultRevisionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResultRevisionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResultRevisionCountAggregateInputType | true
    }

  export interface ResultRevisionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResultRevision'], meta: { name: 'ResultRevision' } }
    /**
     * Find zero or one ResultRevision that matches the filter.
     * @param {ResultRevisionFindUniqueArgs} args - Arguments to find a ResultRevision
     * @example
     * // Get one ResultRevision
     * const resultRevision = await prisma.resultRevision.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResultRevisionFindUniqueArgs>(args: SelectSubset<T, ResultRevisionFindUniqueArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResultRevision that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResultRevisionFindUniqueOrThrowArgs} args - Arguments to find a ResultRevision
     * @example
     * // Get one ResultRevision
     * const resultRevision = await prisma.resultRevision.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResultRevisionFindUniqueOrThrowArgs>(args: SelectSubset<T, ResultRevisionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResultRevision that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionFindFirstArgs} args - Arguments to find a ResultRevision
     * @example
     * // Get one ResultRevision
     * const resultRevision = await prisma.resultRevision.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResultRevisionFindFirstArgs>(args?: SelectSubset<T, ResultRevisionFindFirstArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResultRevision that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionFindFirstOrThrowArgs} args - Arguments to find a ResultRevision
     * @example
     * // Get one ResultRevision
     * const resultRevision = await prisma.resultRevision.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResultRevisionFindFirstOrThrowArgs>(args?: SelectSubset<T, ResultRevisionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResultRevisions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResultRevisions
     * const resultRevisions = await prisma.resultRevision.findMany()
     * 
     * // Get first 10 ResultRevisions
     * const resultRevisions = await prisma.resultRevision.findMany({ take: 10 })
     * 
     * // Only select the `revisionNumber`
     * const resultRevisionWithRevisionNumberOnly = await prisma.resultRevision.findMany({ select: { revisionNumber: true } })
     * 
     */
    findMany<T extends ResultRevisionFindManyArgs>(args?: SelectSubset<T, ResultRevisionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResultRevision.
     * @param {ResultRevisionCreateArgs} args - Arguments to create a ResultRevision.
     * @example
     * // Create one ResultRevision
     * const ResultRevision = await prisma.resultRevision.create({
     *   data: {
     *     // ... data to create a ResultRevision
     *   }
     * })
     * 
     */
    create<T extends ResultRevisionCreateArgs>(args: SelectSubset<T, ResultRevisionCreateArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResultRevisions.
     * @param {ResultRevisionCreateManyArgs} args - Arguments to create many ResultRevisions.
     * @example
     * // Create many ResultRevisions
     * const resultRevision = await prisma.resultRevision.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResultRevisionCreateManyArgs>(args?: SelectSubset<T, ResultRevisionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResultRevisions and returns the data saved in the database.
     * @param {ResultRevisionCreateManyAndReturnArgs} args - Arguments to create many ResultRevisions.
     * @example
     * // Create many ResultRevisions
     * const resultRevision = await prisma.resultRevision.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResultRevisions and only return the `revisionNumber`
     * const resultRevisionWithRevisionNumberOnly = await prisma.resultRevision.createManyAndReturn({
     *   select: { revisionNumber: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResultRevisionCreateManyAndReturnArgs>(args?: SelectSubset<T, ResultRevisionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResultRevision.
     * @param {ResultRevisionDeleteArgs} args - Arguments to delete one ResultRevision.
     * @example
     * // Delete one ResultRevision
     * const ResultRevision = await prisma.resultRevision.delete({
     *   where: {
     *     // ... filter to delete one ResultRevision
     *   }
     * })
     * 
     */
    delete<T extends ResultRevisionDeleteArgs>(args: SelectSubset<T, ResultRevisionDeleteArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResultRevision.
     * @param {ResultRevisionUpdateArgs} args - Arguments to update one ResultRevision.
     * @example
     * // Update one ResultRevision
     * const resultRevision = await prisma.resultRevision.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResultRevisionUpdateArgs>(args: SelectSubset<T, ResultRevisionUpdateArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResultRevisions.
     * @param {ResultRevisionDeleteManyArgs} args - Arguments to filter ResultRevisions to delete.
     * @example
     * // Delete a few ResultRevisions
     * const { count } = await prisma.resultRevision.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResultRevisionDeleteManyArgs>(args?: SelectSubset<T, ResultRevisionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResultRevisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResultRevisions
     * const resultRevision = await prisma.resultRevision.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResultRevisionUpdateManyArgs>(args: SelectSubset<T, ResultRevisionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResultRevisions and returns the data updated in the database.
     * @param {ResultRevisionUpdateManyAndReturnArgs} args - Arguments to update many ResultRevisions.
     * @example
     * // Update many ResultRevisions
     * const resultRevision = await prisma.resultRevision.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResultRevisions and only return the `revisionNumber`
     * const resultRevisionWithRevisionNumberOnly = await prisma.resultRevision.updateManyAndReturn({
     *   select: { revisionNumber: true },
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
    updateManyAndReturn<T extends ResultRevisionUpdateManyAndReturnArgs>(args: SelectSubset<T, ResultRevisionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResultRevision.
     * @param {ResultRevisionUpsertArgs} args - Arguments to update or create a ResultRevision.
     * @example
     * // Update or create a ResultRevision
     * const resultRevision = await prisma.resultRevision.upsert({
     *   create: {
     *     // ... data to create a ResultRevision
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResultRevision we want to update
     *   }
     * })
     */
    upsert<T extends ResultRevisionUpsertArgs>(args: SelectSubset<T, ResultRevisionUpsertArgs<ExtArgs>>): Prisma__ResultRevisionClient<$Result.GetResult<Prisma.$ResultRevisionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResultRevisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionCountArgs} args - Arguments to filter ResultRevisions to count.
     * @example
     * // Count the number of ResultRevisions
     * const count = await prisma.resultRevision.count({
     *   where: {
     *     // ... the filter for the ResultRevisions we want to count
     *   }
     * })
    **/
    count<T extends ResultRevisionCountArgs>(
      args?: Subset<T, ResultRevisionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResultRevisionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResultRevision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResultRevisionAggregateArgs>(args: Subset<T, ResultRevisionAggregateArgs>): Prisma.PrismaPromise<GetResultRevisionAggregateType<T>>

    /**
     * Group by ResultRevision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultRevisionGroupByArgs} args - Group by arguments.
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
      T extends ResultRevisionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResultRevisionGroupByArgs['orderBy'] }
        : { orderBy?: ResultRevisionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResultRevisionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResultRevisionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResultRevision model
   */
  readonly fields: ResultRevisionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResultRevision.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResultRevisionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ResultRevision model
   */
  interface ResultRevisionFieldRefs {
    readonly revisionNumber: FieldRef<"ResultRevision", 'Int'>
    readonly answerKeyVersionMap: FieldRef<"ResultRevision", 'Json'>
    readonly normalisationVerId: FieldRef<"ResultRevision", 'String'>
    readonly reasonCode: FieldRef<"ResultRevision", 'String'>
    readonly explanation: FieldRef<"ResultRevision", 'String'>
    readonly meritChecksum: FieldRef<"ResultRevision", 'String'>
    readonly publishedAt: FieldRef<"ResultRevision", 'DateTime'>
    readonly createdAt: FieldRef<"ResultRevision", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResultRevision findUnique
   */
  export type ResultRevisionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter, which ResultRevision to fetch.
     */
    where: ResultRevisionWhereUniqueInput
  }

  /**
   * ResultRevision findUniqueOrThrow
   */
  export type ResultRevisionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter, which ResultRevision to fetch.
     */
    where: ResultRevisionWhereUniqueInput
  }

  /**
   * ResultRevision findFirst
   */
  export type ResultRevisionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter, which ResultRevision to fetch.
     */
    where?: ResultRevisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultRevisions to fetch.
     */
    orderBy?: ResultRevisionOrderByWithRelationInput | ResultRevisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResultRevisions.
     */
    cursor?: ResultRevisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultRevisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultRevisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResultRevisions.
     */
    distinct?: ResultRevisionScalarFieldEnum | ResultRevisionScalarFieldEnum[]
  }

  /**
   * ResultRevision findFirstOrThrow
   */
  export type ResultRevisionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter, which ResultRevision to fetch.
     */
    where?: ResultRevisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultRevisions to fetch.
     */
    orderBy?: ResultRevisionOrderByWithRelationInput | ResultRevisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResultRevisions.
     */
    cursor?: ResultRevisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultRevisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultRevisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResultRevisions.
     */
    distinct?: ResultRevisionScalarFieldEnum | ResultRevisionScalarFieldEnum[]
  }

  /**
   * ResultRevision findMany
   */
  export type ResultRevisionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter, which ResultRevisions to fetch.
     */
    where?: ResultRevisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResultRevisions to fetch.
     */
    orderBy?: ResultRevisionOrderByWithRelationInput | ResultRevisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResultRevisions.
     */
    cursor?: ResultRevisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResultRevisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResultRevisions.
     */
    skip?: number
    distinct?: ResultRevisionScalarFieldEnum | ResultRevisionScalarFieldEnum[]
  }

  /**
   * ResultRevision create
   */
  export type ResultRevisionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * The data needed to create a ResultRevision.
     */
    data: XOR<ResultRevisionCreateInput, ResultRevisionUncheckedCreateInput>
  }

  /**
   * ResultRevision createMany
   */
  export type ResultRevisionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResultRevisions.
     */
    data: ResultRevisionCreateManyInput | ResultRevisionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResultRevision createManyAndReturn
   */
  export type ResultRevisionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * The data used to create many ResultRevisions.
     */
    data: ResultRevisionCreateManyInput | ResultRevisionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResultRevision update
   */
  export type ResultRevisionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * The data needed to update a ResultRevision.
     */
    data: XOR<ResultRevisionUpdateInput, ResultRevisionUncheckedUpdateInput>
    /**
     * Choose, which ResultRevision to update.
     */
    where: ResultRevisionWhereUniqueInput
  }

  /**
   * ResultRevision updateMany
   */
  export type ResultRevisionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResultRevisions.
     */
    data: XOR<ResultRevisionUpdateManyMutationInput, ResultRevisionUncheckedUpdateManyInput>
    /**
     * Filter which ResultRevisions to update
     */
    where?: ResultRevisionWhereInput
    /**
     * Limit how many ResultRevisions to update.
     */
    limit?: number
  }

  /**
   * ResultRevision updateManyAndReturn
   */
  export type ResultRevisionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * The data used to update ResultRevisions.
     */
    data: XOR<ResultRevisionUpdateManyMutationInput, ResultRevisionUncheckedUpdateManyInput>
    /**
     * Filter which ResultRevisions to update
     */
    where?: ResultRevisionWhereInput
    /**
     * Limit how many ResultRevisions to update.
     */
    limit?: number
  }

  /**
   * ResultRevision upsert
   */
  export type ResultRevisionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * The filter to search for the ResultRevision to update in case it exists.
     */
    where: ResultRevisionWhereUniqueInput
    /**
     * In case the ResultRevision found by the `where` argument doesn't exist, create a new ResultRevision with this data.
     */
    create: XOR<ResultRevisionCreateInput, ResultRevisionUncheckedCreateInput>
    /**
     * In case the ResultRevision was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResultRevisionUpdateInput, ResultRevisionUncheckedUpdateInput>
  }

  /**
   * ResultRevision delete
   */
  export type ResultRevisionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
    /**
     * Filter which ResultRevision to delete.
     */
    where: ResultRevisionWhereUniqueInput
  }

  /**
   * ResultRevision deleteMany
   */
  export type ResultRevisionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResultRevisions to delete
     */
    where?: ResultRevisionWhereInput
    /**
     * Limit how many ResultRevisions to delete.
     */
    limit?: number
  }

  /**
   * ResultRevision without action
   */
  export type ResultRevisionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResultRevision
     */
    select?: ResultRevisionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResultRevision
     */
    omit?: ResultRevisionOmit<ExtArgs> | null
  }


  /**
   * Model MeritEntry
   */

  export type AggregateMeritEntry = {
    _count: MeritEntryCountAggregateOutputType | null
    _avg: MeritEntryAvgAggregateOutputType | null
    _sum: MeritEntrySumAggregateOutputType | null
    _min: MeritEntryMinAggregateOutputType | null
    _max: MeritEntryMaxAggregateOutputType | null
  }

  export type MeritEntryAvgAggregateOutputType = {
    revisionNumber: number | null
    rank: number | null
    normalisedScore: Decimal | null
    rawScore: Decimal | null
    wrongCount: number | null
  }

  export type MeritEntrySumAggregateOutputType = {
    revisionNumber: number | null
    rank: number | null
    normalisedScore: Decimal | null
    rawScore: Decimal | null
    wrongCount: number | null
  }

  export type MeritEntryMinAggregateOutputType = {
    revisionNumber: number | null
    applicantId: string | null
    fullName: string | null
    rank: number | null
    normalisedScore: Decimal | null
    rawScore: Decimal | null
    wrongCount: number | null
    dob: Date | null
    selectedDeptId: string | null
  }

  export type MeritEntryMaxAggregateOutputType = {
    revisionNumber: number | null
    applicantId: string | null
    fullName: string | null
    rank: number | null
    normalisedScore: Decimal | null
    rawScore: Decimal | null
    wrongCount: number | null
    dob: Date | null
    selectedDeptId: string | null
  }

  export type MeritEntryCountAggregateOutputType = {
    revisionNumber: number
    applicantId: number
    fullName: number
    rank: number
    normalisedScore: number
    rawScore: number
    wrongCount: number
    dob: number
    selectedDeptId: number
    scoreLineageJson: number
    _all: number
  }


  export type MeritEntryAvgAggregateInputType = {
    revisionNumber?: true
    rank?: true
    normalisedScore?: true
    rawScore?: true
    wrongCount?: true
  }

  export type MeritEntrySumAggregateInputType = {
    revisionNumber?: true
    rank?: true
    normalisedScore?: true
    rawScore?: true
    wrongCount?: true
  }

  export type MeritEntryMinAggregateInputType = {
    revisionNumber?: true
    applicantId?: true
    fullName?: true
    rank?: true
    normalisedScore?: true
    rawScore?: true
    wrongCount?: true
    dob?: true
    selectedDeptId?: true
  }

  export type MeritEntryMaxAggregateInputType = {
    revisionNumber?: true
    applicantId?: true
    fullName?: true
    rank?: true
    normalisedScore?: true
    rawScore?: true
    wrongCount?: true
    dob?: true
    selectedDeptId?: true
  }

  export type MeritEntryCountAggregateInputType = {
    revisionNumber?: true
    applicantId?: true
    fullName?: true
    rank?: true
    normalisedScore?: true
    rawScore?: true
    wrongCount?: true
    dob?: true
    selectedDeptId?: true
    scoreLineageJson?: true
    _all?: true
  }

  export type MeritEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeritEntry to aggregate.
     */
    where?: MeritEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeritEntries to fetch.
     */
    orderBy?: MeritEntryOrderByWithRelationInput | MeritEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MeritEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeritEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeritEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MeritEntries
    **/
    _count?: true | MeritEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MeritEntryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MeritEntrySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MeritEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MeritEntryMaxAggregateInputType
  }

  export type GetMeritEntryAggregateType<T extends MeritEntryAggregateArgs> = {
        [P in keyof T & keyof AggregateMeritEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMeritEntry[P]>
      : GetScalarType<T[P], AggregateMeritEntry[P]>
  }




  export type MeritEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeritEntryWhereInput
    orderBy?: MeritEntryOrderByWithAggregationInput | MeritEntryOrderByWithAggregationInput[]
    by: MeritEntryScalarFieldEnum[] | MeritEntryScalarFieldEnum
    having?: MeritEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MeritEntryCountAggregateInputType | true
    _avg?: MeritEntryAvgAggregateInputType
    _sum?: MeritEntrySumAggregateInputType
    _min?: MeritEntryMinAggregateInputType
    _max?: MeritEntryMaxAggregateInputType
  }

  export type MeritEntryGroupByOutputType = {
    revisionNumber: number
    applicantId: string
    fullName: string | null
    rank: number
    normalisedScore: Decimal
    rawScore: Decimal
    wrongCount: number
    dob: Date
    selectedDeptId: string | null
    scoreLineageJson: JsonValue
    _count: MeritEntryCountAggregateOutputType | null
    _avg: MeritEntryAvgAggregateOutputType | null
    _sum: MeritEntrySumAggregateOutputType | null
    _min: MeritEntryMinAggregateOutputType | null
    _max: MeritEntryMaxAggregateOutputType | null
  }

  type GetMeritEntryGroupByPayload<T extends MeritEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MeritEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MeritEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MeritEntryGroupByOutputType[P]>
            : GetScalarType<T[P], MeritEntryGroupByOutputType[P]>
        }
      >
    >


  export type MeritEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    applicantId?: boolean
    fullName?: boolean
    rank?: boolean
    normalisedScore?: boolean
    rawScore?: boolean
    wrongCount?: boolean
    dob?: boolean
    selectedDeptId?: boolean
    scoreLineageJson?: boolean
  }, ExtArgs["result"]["meritEntry"]>

  export type MeritEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    applicantId?: boolean
    fullName?: boolean
    rank?: boolean
    normalisedScore?: boolean
    rawScore?: boolean
    wrongCount?: boolean
    dob?: boolean
    selectedDeptId?: boolean
    scoreLineageJson?: boolean
  }, ExtArgs["result"]["meritEntry"]>

  export type MeritEntrySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    applicantId?: boolean
    fullName?: boolean
    rank?: boolean
    normalisedScore?: boolean
    rawScore?: boolean
    wrongCount?: boolean
    dob?: boolean
    selectedDeptId?: boolean
    scoreLineageJson?: boolean
  }, ExtArgs["result"]["meritEntry"]>

  export type MeritEntrySelectScalar = {
    revisionNumber?: boolean
    applicantId?: boolean
    fullName?: boolean
    rank?: boolean
    normalisedScore?: boolean
    rawScore?: boolean
    wrongCount?: boolean
    dob?: boolean
    selectedDeptId?: boolean
    scoreLineageJson?: boolean
  }

  export type MeritEntryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"revisionNumber" | "applicantId" | "fullName" | "rank" | "normalisedScore" | "rawScore" | "wrongCount" | "dob" | "selectedDeptId" | "scoreLineageJson", ExtArgs["result"]["meritEntry"]>

  export type $MeritEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MeritEntry"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      revisionNumber: number
      applicantId: string
      fullName: string | null
      rank: number
      normalisedScore: Prisma.Decimal
      rawScore: Prisma.Decimal
      wrongCount: number
      dob: Date
      selectedDeptId: string | null
      scoreLineageJson: Prisma.JsonValue
    }, ExtArgs["result"]["meritEntry"]>
    composites: {}
  }

  type MeritEntryGetPayload<S extends boolean | null | undefined | MeritEntryDefaultArgs> = $Result.GetResult<Prisma.$MeritEntryPayload, S>

  type MeritEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MeritEntryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MeritEntryCountAggregateInputType | true
    }

  export interface MeritEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MeritEntry'], meta: { name: 'MeritEntry' } }
    /**
     * Find zero or one MeritEntry that matches the filter.
     * @param {MeritEntryFindUniqueArgs} args - Arguments to find a MeritEntry
     * @example
     * // Get one MeritEntry
     * const meritEntry = await prisma.meritEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeritEntryFindUniqueArgs>(args: SelectSubset<T, MeritEntryFindUniqueArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MeritEntry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeritEntryFindUniqueOrThrowArgs} args - Arguments to find a MeritEntry
     * @example
     * // Get one MeritEntry
     * const meritEntry = await prisma.meritEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeritEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, MeritEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeritEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryFindFirstArgs} args - Arguments to find a MeritEntry
     * @example
     * // Get one MeritEntry
     * const meritEntry = await prisma.meritEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeritEntryFindFirstArgs>(args?: SelectSubset<T, MeritEntryFindFirstArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeritEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryFindFirstOrThrowArgs} args - Arguments to find a MeritEntry
     * @example
     * // Get one MeritEntry
     * const meritEntry = await prisma.meritEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeritEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, MeritEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MeritEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MeritEntries
     * const meritEntries = await prisma.meritEntry.findMany()
     * 
     * // Get first 10 MeritEntries
     * const meritEntries = await prisma.meritEntry.findMany({ take: 10 })
     * 
     * // Only select the `revisionNumber`
     * const meritEntryWithRevisionNumberOnly = await prisma.meritEntry.findMany({ select: { revisionNumber: true } })
     * 
     */
    findMany<T extends MeritEntryFindManyArgs>(args?: SelectSubset<T, MeritEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MeritEntry.
     * @param {MeritEntryCreateArgs} args - Arguments to create a MeritEntry.
     * @example
     * // Create one MeritEntry
     * const MeritEntry = await prisma.meritEntry.create({
     *   data: {
     *     // ... data to create a MeritEntry
     *   }
     * })
     * 
     */
    create<T extends MeritEntryCreateArgs>(args: SelectSubset<T, MeritEntryCreateArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MeritEntries.
     * @param {MeritEntryCreateManyArgs} args - Arguments to create many MeritEntries.
     * @example
     * // Create many MeritEntries
     * const meritEntry = await prisma.meritEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MeritEntryCreateManyArgs>(args?: SelectSubset<T, MeritEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MeritEntries and returns the data saved in the database.
     * @param {MeritEntryCreateManyAndReturnArgs} args - Arguments to create many MeritEntries.
     * @example
     * // Create many MeritEntries
     * const meritEntry = await prisma.meritEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MeritEntries and only return the `revisionNumber`
     * const meritEntryWithRevisionNumberOnly = await prisma.meritEntry.createManyAndReturn({
     *   select: { revisionNumber: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MeritEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, MeritEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MeritEntry.
     * @param {MeritEntryDeleteArgs} args - Arguments to delete one MeritEntry.
     * @example
     * // Delete one MeritEntry
     * const MeritEntry = await prisma.meritEntry.delete({
     *   where: {
     *     // ... filter to delete one MeritEntry
     *   }
     * })
     * 
     */
    delete<T extends MeritEntryDeleteArgs>(args: SelectSubset<T, MeritEntryDeleteArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MeritEntry.
     * @param {MeritEntryUpdateArgs} args - Arguments to update one MeritEntry.
     * @example
     * // Update one MeritEntry
     * const meritEntry = await prisma.meritEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MeritEntryUpdateArgs>(args: SelectSubset<T, MeritEntryUpdateArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MeritEntries.
     * @param {MeritEntryDeleteManyArgs} args - Arguments to filter MeritEntries to delete.
     * @example
     * // Delete a few MeritEntries
     * const { count } = await prisma.meritEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MeritEntryDeleteManyArgs>(args?: SelectSubset<T, MeritEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeritEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MeritEntries
     * const meritEntry = await prisma.meritEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MeritEntryUpdateManyArgs>(args: SelectSubset<T, MeritEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeritEntries and returns the data updated in the database.
     * @param {MeritEntryUpdateManyAndReturnArgs} args - Arguments to update many MeritEntries.
     * @example
     * // Update many MeritEntries
     * const meritEntry = await prisma.meritEntry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MeritEntries and only return the `revisionNumber`
     * const meritEntryWithRevisionNumberOnly = await prisma.meritEntry.updateManyAndReturn({
     *   select: { revisionNumber: true },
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
    updateManyAndReturn<T extends MeritEntryUpdateManyAndReturnArgs>(args: SelectSubset<T, MeritEntryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MeritEntry.
     * @param {MeritEntryUpsertArgs} args - Arguments to update or create a MeritEntry.
     * @example
     * // Update or create a MeritEntry
     * const meritEntry = await prisma.meritEntry.upsert({
     *   create: {
     *     // ... data to create a MeritEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MeritEntry we want to update
     *   }
     * })
     */
    upsert<T extends MeritEntryUpsertArgs>(args: SelectSubset<T, MeritEntryUpsertArgs<ExtArgs>>): Prisma__MeritEntryClient<$Result.GetResult<Prisma.$MeritEntryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MeritEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryCountArgs} args - Arguments to filter MeritEntries to count.
     * @example
     * // Count the number of MeritEntries
     * const count = await prisma.meritEntry.count({
     *   where: {
     *     // ... the filter for the MeritEntries we want to count
     *   }
     * })
    **/
    count<T extends MeritEntryCountArgs>(
      args?: Subset<T, MeritEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MeritEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MeritEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MeritEntryAggregateArgs>(args: Subset<T, MeritEntryAggregateArgs>): Prisma.PrismaPromise<GetMeritEntryAggregateType<T>>

    /**
     * Group by MeritEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeritEntryGroupByArgs} args - Group by arguments.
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
      T extends MeritEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MeritEntryGroupByArgs['orderBy'] }
        : { orderBy?: MeritEntryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MeritEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeritEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MeritEntry model
   */
  readonly fields: MeritEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MeritEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MeritEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the MeritEntry model
   */
  interface MeritEntryFieldRefs {
    readonly revisionNumber: FieldRef<"MeritEntry", 'Int'>
    readonly applicantId: FieldRef<"MeritEntry", 'String'>
    readonly fullName: FieldRef<"MeritEntry", 'String'>
    readonly rank: FieldRef<"MeritEntry", 'Int'>
    readonly normalisedScore: FieldRef<"MeritEntry", 'Decimal'>
    readonly rawScore: FieldRef<"MeritEntry", 'Decimal'>
    readonly wrongCount: FieldRef<"MeritEntry", 'Int'>
    readonly dob: FieldRef<"MeritEntry", 'DateTime'>
    readonly selectedDeptId: FieldRef<"MeritEntry", 'String'>
    readonly scoreLineageJson: FieldRef<"MeritEntry", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * MeritEntry findUnique
   */
  export type MeritEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter, which MeritEntry to fetch.
     */
    where: MeritEntryWhereUniqueInput
  }

  /**
   * MeritEntry findUniqueOrThrow
   */
  export type MeritEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter, which MeritEntry to fetch.
     */
    where: MeritEntryWhereUniqueInput
  }

  /**
   * MeritEntry findFirst
   */
  export type MeritEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter, which MeritEntry to fetch.
     */
    where?: MeritEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeritEntries to fetch.
     */
    orderBy?: MeritEntryOrderByWithRelationInput | MeritEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeritEntries.
     */
    cursor?: MeritEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeritEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeritEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeritEntries.
     */
    distinct?: MeritEntryScalarFieldEnum | MeritEntryScalarFieldEnum[]
  }

  /**
   * MeritEntry findFirstOrThrow
   */
  export type MeritEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter, which MeritEntry to fetch.
     */
    where?: MeritEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeritEntries to fetch.
     */
    orderBy?: MeritEntryOrderByWithRelationInput | MeritEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeritEntries.
     */
    cursor?: MeritEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeritEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeritEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeritEntries.
     */
    distinct?: MeritEntryScalarFieldEnum | MeritEntryScalarFieldEnum[]
  }

  /**
   * MeritEntry findMany
   */
  export type MeritEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter, which MeritEntries to fetch.
     */
    where?: MeritEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeritEntries to fetch.
     */
    orderBy?: MeritEntryOrderByWithRelationInput | MeritEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MeritEntries.
     */
    cursor?: MeritEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeritEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeritEntries.
     */
    skip?: number
    distinct?: MeritEntryScalarFieldEnum | MeritEntryScalarFieldEnum[]
  }

  /**
   * MeritEntry create
   */
  export type MeritEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * The data needed to create a MeritEntry.
     */
    data: XOR<MeritEntryCreateInput, MeritEntryUncheckedCreateInput>
  }

  /**
   * MeritEntry createMany
   */
  export type MeritEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MeritEntries.
     */
    data: MeritEntryCreateManyInput | MeritEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MeritEntry createManyAndReturn
   */
  export type MeritEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * The data used to create many MeritEntries.
     */
    data: MeritEntryCreateManyInput | MeritEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MeritEntry update
   */
  export type MeritEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * The data needed to update a MeritEntry.
     */
    data: XOR<MeritEntryUpdateInput, MeritEntryUncheckedUpdateInput>
    /**
     * Choose, which MeritEntry to update.
     */
    where: MeritEntryWhereUniqueInput
  }

  /**
   * MeritEntry updateMany
   */
  export type MeritEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MeritEntries.
     */
    data: XOR<MeritEntryUpdateManyMutationInput, MeritEntryUncheckedUpdateManyInput>
    /**
     * Filter which MeritEntries to update
     */
    where?: MeritEntryWhereInput
    /**
     * Limit how many MeritEntries to update.
     */
    limit?: number
  }

  /**
   * MeritEntry updateManyAndReturn
   */
  export type MeritEntryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * The data used to update MeritEntries.
     */
    data: XOR<MeritEntryUpdateManyMutationInput, MeritEntryUncheckedUpdateManyInput>
    /**
     * Filter which MeritEntries to update
     */
    where?: MeritEntryWhereInput
    /**
     * Limit how many MeritEntries to update.
     */
    limit?: number
  }

  /**
   * MeritEntry upsert
   */
  export type MeritEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * The filter to search for the MeritEntry to update in case it exists.
     */
    where: MeritEntryWhereUniqueInput
    /**
     * In case the MeritEntry found by the `where` argument doesn't exist, create a new MeritEntry with this data.
     */
    create: XOR<MeritEntryCreateInput, MeritEntryUncheckedCreateInput>
    /**
     * In case the MeritEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MeritEntryUpdateInput, MeritEntryUncheckedUpdateInput>
  }

  /**
   * MeritEntry delete
   */
  export type MeritEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
    /**
     * Filter which MeritEntry to delete.
     */
    where: MeritEntryWhereUniqueInput
  }

  /**
   * MeritEntry deleteMany
   */
  export type MeritEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeritEntries to delete
     */
    where?: MeritEntryWhereInput
    /**
     * Limit how many MeritEntries to delete.
     */
    limit?: number
  }

  /**
   * MeritEntry without action
   */
  export type MeritEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeritEntry
     */
    select?: MeritEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeritEntry
     */
    omit?: MeritEntryOmit<ExtArgs> | null
  }


  /**
   * Model DepartmentSelection
   */

  export type AggregateDepartmentSelection = {
    _count: DepartmentSelectionCountAggregateOutputType | null
    _avg: DepartmentSelectionAvgAggregateOutputType | null
    _sum: DepartmentSelectionSumAggregateOutputType | null
    _min: DepartmentSelectionMinAggregateOutputType | null
    _max: DepartmentSelectionMaxAggregateOutputType | null
  }

  export type DepartmentSelectionAvgAggregateOutputType = {
    revisionNumber: number | null
    rank: number | null
  }

  export type DepartmentSelectionSumAggregateOutputType = {
    revisionNumber: number | null
    rank: number | null
  }

  export type DepartmentSelectionMinAggregateOutputType = {
    revisionNumber: number | null
    departmentId: string | null
    applicantId: string | null
    rank: number | null
    status: $Enums.SelectionStatus | null
  }

  export type DepartmentSelectionMaxAggregateOutputType = {
    revisionNumber: number | null
    departmentId: string | null
    applicantId: string | null
    rank: number | null
    status: $Enums.SelectionStatus | null
  }

  export type DepartmentSelectionCountAggregateOutputType = {
    revisionNumber: number
    departmentId: number
    applicantId: number
    rank: number
    status: number
    _all: number
  }


  export type DepartmentSelectionAvgAggregateInputType = {
    revisionNumber?: true
    rank?: true
  }

  export type DepartmentSelectionSumAggregateInputType = {
    revisionNumber?: true
    rank?: true
  }

  export type DepartmentSelectionMinAggregateInputType = {
    revisionNumber?: true
    departmentId?: true
    applicantId?: true
    rank?: true
    status?: true
  }

  export type DepartmentSelectionMaxAggregateInputType = {
    revisionNumber?: true
    departmentId?: true
    applicantId?: true
    rank?: true
    status?: true
  }

  export type DepartmentSelectionCountAggregateInputType = {
    revisionNumber?: true
    departmentId?: true
    applicantId?: true
    rank?: true
    status?: true
    _all?: true
  }

  export type DepartmentSelectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentSelection to aggregate.
     */
    where?: DepartmentSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentSelections to fetch.
     */
    orderBy?: DepartmentSelectionOrderByWithRelationInput | DepartmentSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartmentSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepartmentSelections
    **/
    _count?: true | DepartmentSelectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepartmentSelectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepartmentSelectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentSelectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentSelectionMaxAggregateInputType
  }

  export type GetDepartmentSelectionAggregateType<T extends DepartmentSelectionAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartmentSelection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartmentSelection[P]>
      : GetScalarType<T[P], AggregateDepartmentSelection[P]>
  }




  export type DepartmentSelectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentSelectionWhereInput
    orderBy?: DepartmentSelectionOrderByWithAggregationInput | DepartmentSelectionOrderByWithAggregationInput[]
    by: DepartmentSelectionScalarFieldEnum[] | DepartmentSelectionScalarFieldEnum
    having?: DepartmentSelectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartmentSelectionCountAggregateInputType | true
    _avg?: DepartmentSelectionAvgAggregateInputType
    _sum?: DepartmentSelectionSumAggregateInputType
    _min?: DepartmentSelectionMinAggregateInputType
    _max?: DepartmentSelectionMaxAggregateInputType
  }

  export type DepartmentSelectionGroupByOutputType = {
    revisionNumber: number
    departmentId: string
    applicantId: string
    rank: number
    status: $Enums.SelectionStatus
    _count: DepartmentSelectionCountAggregateOutputType | null
    _avg: DepartmentSelectionAvgAggregateOutputType | null
    _sum: DepartmentSelectionSumAggregateOutputType | null
    _min: DepartmentSelectionMinAggregateOutputType | null
    _max: DepartmentSelectionMaxAggregateOutputType | null
  }

  type GetDepartmentSelectionGroupByPayload<T extends DepartmentSelectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartmentSelectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartmentSelectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartmentSelectionGroupByOutputType[P]>
            : GetScalarType<T[P], DepartmentSelectionGroupByOutputType[P]>
        }
      >
    >


  export type DepartmentSelectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    departmentId?: boolean
    applicantId?: boolean
    rank?: boolean
    status?: boolean
  }, ExtArgs["result"]["departmentSelection"]>

  export type DepartmentSelectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    departmentId?: boolean
    applicantId?: boolean
    rank?: boolean
    status?: boolean
  }, ExtArgs["result"]["departmentSelection"]>

  export type DepartmentSelectionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    revisionNumber?: boolean
    departmentId?: boolean
    applicantId?: boolean
    rank?: boolean
    status?: boolean
  }, ExtArgs["result"]["departmentSelection"]>

  export type DepartmentSelectionSelectScalar = {
    revisionNumber?: boolean
    departmentId?: boolean
    applicantId?: boolean
    rank?: boolean
    status?: boolean
  }

  export type DepartmentSelectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"revisionNumber" | "departmentId" | "applicantId" | "rank" | "status", ExtArgs["result"]["departmentSelection"]>

  export type $DepartmentSelectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepartmentSelection"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      revisionNumber: number
      departmentId: string
      applicantId: string
      rank: number
      status: $Enums.SelectionStatus
    }, ExtArgs["result"]["departmentSelection"]>
    composites: {}
  }

  type DepartmentSelectionGetPayload<S extends boolean | null | undefined | DepartmentSelectionDefaultArgs> = $Result.GetResult<Prisma.$DepartmentSelectionPayload, S>

  type DepartmentSelectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartmentSelectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartmentSelectionCountAggregateInputType | true
    }

  export interface DepartmentSelectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepartmentSelection'], meta: { name: 'DepartmentSelection' } }
    /**
     * Find zero or one DepartmentSelection that matches the filter.
     * @param {DepartmentSelectionFindUniqueArgs} args - Arguments to find a DepartmentSelection
     * @example
     * // Get one DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentSelectionFindUniqueArgs>(args: SelectSubset<T, DepartmentSelectionFindUniqueArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepartmentSelection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentSelectionFindUniqueOrThrowArgs} args - Arguments to find a DepartmentSelection
     * @example
     * // Get one DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentSelectionFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartmentSelectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentSelection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionFindFirstArgs} args - Arguments to find a DepartmentSelection
     * @example
     * // Get one DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentSelectionFindFirstArgs>(args?: SelectSubset<T, DepartmentSelectionFindFirstArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentSelection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionFindFirstOrThrowArgs} args - Arguments to find a DepartmentSelection
     * @example
     * // Get one DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentSelectionFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartmentSelectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepartmentSelections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepartmentSelections
     * const departmentSelections = await prisma.departmentSelection.findMany()
     * 
     * // Get first 10 DepartmentSelections
     * const departmentSelections = await prisma.departmentSelection.findMany({ take: 10 })
     * 
     * // Only select the `revisionNumber`
     * const departmentSelectionWithRevisionNumberOnly = await prisma.departmentSelection.findMany({ select: { revisionNumber: true } })
     * 
     */
    findMany<T extends DepartmentSelectionFindManyArgs>(args?: SelectSubset<T, DepartmentSelectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepartmentSelection.
     * @param {DepartmentSelectionCreateArgs} args - Arguments to create a DepartmentSelection.
     * @example
     * // Create one DepartmentSelection
     * const DepartmentSelection = await prisma.departmentSelection.create({
     *   data: {
     *     // ... data to create a DepartmentSelection
     *   }
     * })
     * 
     */
    create<T extends DepartmentSelectionCreateArgs>(args: SelectSubset<T, DepartmentSelectionCreateArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepartmentSelections.
     * @param {DepartmentSelectionCreateManyArgs} args - Arguments to create many DepartmentSelections.
     * @example
     * // Create many DepartmentSelections
     * const departmentSelection = await prisma.departmentSelection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartmentSelectionCreateManyArgs>(args?: SelectSubset<T, DepartmentSelectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepartmentSelections and returns the data saved in the database.
     * @param {DepartmentSelectionCreateManyAndReturnArgs} args - Arguments to create many DepartmentSelections.
     * @example
     * // Create many DepartmentSelections
     * const departmentSelection = await prisma.departmentSelection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepartmentSelections and only return the `revisionNumber`
     * const departmentSelectionWithRevisionNumberOnly = await prisma.departmentSelection.createManyAndReturn({
     *   select: { revisionNumber: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartmentSelectionCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartmentSelectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepartmentSelection.
     * @param {DepartmentSelectionDeleteArgs} args - Arguments to delete one DepartmentSelection.
     * @example
     * // Delete one DepartmentSelection
     * const DepartmentSelection = await prisma.departmentSelection.delete({
     *   where: {
     *     // ... filter to delete one DepartmentSelection
     *   }
     * })
     * 
     */
    delete<T extends DepartmentSelectionDeleteArgs>(args: SelectSubset<T, DepartmentSelectionDeleteArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepartmentSelection.
     * @param {DepartmentSelectionUpdateArgs} args - Arguments to update one DepartmentSelection.
     * @example
     * // Update one DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartmentSelectionUpdateArgs>(args: SelectSubset<T, DepartmentSelectionUpdateArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepartmentSelections.
     * @param {DepartmentSelectionDeleteManyArgs} args - Arguments to filter DepartmentSelections to delete.
     * @example
     * // Delete a few DepartmentSelections
     * const { count } = await prisma.departmentSelection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartmentSelectionDeleteManyArgs>(args?: SelectSubset<T, DepartmentSelectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentSelections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepartmentSelections
     * const departmentSelection = await prisma.departmentSelection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartmentSelectionUpdateManyArgs>(args: SelectSubset<T, DepartmentSelectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentSelections and returns the data updated in the database.
     * @param {DepartmentSelectionUpdateManyAndReturnArgs} args - Arguments to update many DepartmentSelections.
     * @example
     * // Update many DepartmentSelections
     * const departmentSelection = await prisma.departmentSelection.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepartmentSelections and only return the `revisionNumber`
     * const departmentSelectionWithRevisionNumberOnly = await prisma.departmentSelection.updateManyAndReturn({
     *   select: { revisionNumber: true },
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
    updateManyAndReturn<T extends DepartmentSelectionUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartmentSelectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepartmentSelection.
     * @param {DepartmentSelectionUpsertArgs} args - Arguments to update or create a DepartmentSelection.
     * @example
     * // Update or create a DepartmentSelection
     * const departmentSelection = await prisma.departmentSelection.upsert({
     *   create: {
     *     // ... data to create a DepartmentSelection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepartmentSelection we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentSelectionUpsertArgs>(args: SelectSubset<T, DepartmentSelectionUpsertArgs<ExtArgs>>): Prisma__DepartmentSelectionClient<$Result.GetResult<Prisma.$DepartmentSelectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepartmentSelections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionCountArgs} args - Arguments to filter DepartmentSelections to count.
     * @example
     * // Count the number of DepartmentSelections
     * const count = await prisma.departmentSelection.count({
     *   where: {
     *     // ... the filter for the DepartmentSelections we want to count
     *   }
     * })
    **/
    count<T extends DepartmentSelectionCountArgs>(
      args?: Subset<T, DepartmentSelectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartmentSelectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepartmentSelection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentSelectionAggregateArgs>(args: Subset<T, DepartmentSelectionAggregateArgs>): Prisma.PrismaPromise<GetDepartmentSelectionAggregateType<T>>

    /**
     * Group by DepartmentSelection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentSelectionGroupByArgs} args - Group by arguments.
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
      T extends DepartmentSelectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartmentSelectionGroupByArgs['orderBy'] }
        : { orderBy?: DepartmentSelectionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DepartmentSelectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentSelectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepartmentSelection model
   */
  readonly fields: DepartmentSelectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepartmentSelection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartmentSelectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the DepartmentSelection model
   */
  interface DepartmentSelectionFieldRefs {
    readonly revisionNumber: FieldRef<"DepartmentSelection", 'Int'>
    readonly departmentId: FieldRef<"DepartmentSelection", 'String'>
    readonly applicantId: FieldRef<"DepartmentSelection", 'String'>
    readonly rank: FieldRef<"DepartmentSelection", 'Int'>
    readonly status: FieldRef<"DepartmentSelection", 'SelectionStatus'>
  }
    

  // Custom InputTypes
  /**
   * DepartmentSelection findUnique
   */
  export type DepartmentSelectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentSelection to fetch.
     */
    where: DepartmentSelectionWhereUniqueInput
  }

  /**
   * DepartmentSelection findUniqueOrThrow
   */
  export type DepartmentSelectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentSelection to fetch.
     */
    where: DepartmentSelectionWhereUniqueInput
  }

  /**
   * DepartmentSelection findFirst
   */
  export type DepartmentSelectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentSelection to fetch.
     */
    where?: DepartmentSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentSelections to fetch.
     */
    orderBy?: DepartmentSelectionOrderByWithRelationInput | DepartmentSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentSelections.
     */
    cursor?: DepartmentSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentSelections.
     */
    distinct?: DepartmentSelectionScalarFieldEnum | DepartmentSelectionScalarFieldEnum[]
  }

  /**
   * DepartmentSelection findFirstOrThrow
   */
  export type DepartmentSelectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentSelection to fetch.
     */
    where?: DepartmentSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentSelections to fetch.
     */
    orderBy?: DepartmentSelectionOrderByWithRelationInput | DepartmentSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentSelections.
     */
    cursor?: DepartmentSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentSelections.
     */
    distinct?: DepartmentSelectionScalarFieldEnum | DepartmentSelectionScalarFieldEnum[]
  }

  /**
   * DepartmentSelection findMany
   */
  export type DepartmentSelectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentSelections to fetch.
     */
    where?: DepartmentSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentSelections to fetch.
     */
    orderBy?: DepartmentSelectionOrderByWithRelationInput | DepartmentSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepartmentSelections.
     */
    cursor?: DepartmentSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentSelections.
     */
    skip?: number
    distinct?: DepartmentSelectionScalarFieldEnum | DepartmentSelectionScalarFieldEnum[]
  }

  /**
   * DepartmentSelection create
   */
  export type DepartmentSelectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * The data needed to create a DepartmentSelection.
     */
    data: XOR<DepartmentSelectionCreateInput, DepartmentSelectionUncheckedCreateInput>
  }

  /**
   * DepartmentSelection createMany
   */
  export type DepartmentSelectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepartmentSelections.
     */
    data: DepartmentSelectionCreateManyInput | DepartmentSelectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentSelection createManyAndReturn
   */
  export type DepartmentSelectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * The data used to create many DepartmentSelections.
     */
    data: DepartmentSelectionCreateManyInput | DepartmentSelectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentSelection update
   */
  export type DepartmentSelectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * The data needed to update a DepartmentSelection.
     */
    data: XOR<DepartmentSelectionUpdateInput, DepartmentSelectionUncheckedUpdateInput>
    /**
     * Choose, which DepartmentSelection to update.
     */
    where: DepartmentSelectionWhereUniqueInput
  }

  /**
   * DepartmentSelection updateMany
   */
  export type DepartmentSelectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepartmentSelections.
     */
    data: XOR<DepartmentSelectionUpdateManyMutationInput, DepartmentSelectionUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentSelections to update
     */
    where?: DepartmentSelectionWhereInput
    /**
     * Limit how many DepartmentSelections to update.
     */
    limit?: number
  }

  /**
   * DepartmentSelection updateManyAndReturn
   */
  export type DepartmentSelectionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * The data used to update DepartmentSelections.
     */
    data: XOR<DepartmentSelectionUpdateManyMutationInput, DepartmentSelectionUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentSelections to update
     */
    where?: DepartmentSelectionWhereInput
    /**
     * Limit how many DepartmentSelections to update.
     */
    limit?: number
  }

  /**
   * DepartmentSelection upsert
   */
  export type DepartmentSelectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * The filter to search for the DepartmentSelection to update in case it exists.
     */
    where: DepartmentSelectionWhereUniqueInput
    /**
     * In case the DepartmentSelection found by the `where` argument doesn't exist, create a new DepartmentSelection with this data.
     */
    create: XOR<DepartmentSelectionCreateInput, DepartmentSelectionUncheckedCreateInput>
    /**
     * In case the DepartmentSelection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartmentSelectionUpdateInput, DepartmentSelectionUncheckedUpdateInput>
  }

  /**
   * DepartmentSelection delete
   */
  export type DepartmentSelectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
    /**
     * Filter which DepartmentSelection to delete.
     */
    where: DepartmentSelectionWhereUniqueInput
  }

  /**
   * DepartmentSelection deleteMany
   */
  export type DepartmentSelectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentSelections to delete
     */
    where?: DepartmentSelectionWhereInput
    /**
     * Limit how many DepartmentSelections to delete.
     */
    limit?: number
  }

  /**
   * DepartmentSelection without action
   */
  export type DepartmentSelectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentSelection
     */
    select?: DepartmentSelectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentSelection
     */
    omit?: DepartmentSelectionOmit<ExtArgs> | null
  }


  /**
   * Model EventArchive
   */

  export type AggregateEventArchive = {
    _count: EventArchiveCountAggregateOutputType | null
    _avg: EventArchiveAvgAggregateOutputType | null
    _sum: EventArchiveSumAggregateOutputType | null
    _min: EventArchiveMinAggregateOutputType | null
    _max: EventArchiveMaxAggregateOutputType | null
  }

  export type EventArchiveAvgAggregateOutputType = {
    streamSeq: number | null
    schemaVersion: number | null
    aggregateSeq: number | null
  }

  export type EventArchiveSumAggregateOutputType = {
    streamSeq: bigint | null
    schemaVersion: number | null
    aggregateSeq: bigint | null
  }

  export type EventArchiveMinAggregateOutputType = {
    streamSeq: bigint | null
    streamId: string | null
    eventId: string | null
    eventType: string | null
    schemaVersion: number | null
    aggregateType: string | null
    aggregateId: string | null
    aggregateSeq: bigint | null
    correlationId: string | null
    occurredAt: Date | null
    archivedAt: Date | null
  }

  export type EventArchiveMaxAggregateOutputType = {
    streamSeq: bigint | null
    streamId: string | null
    eventId: string | null
    eventType: string | null
    schemaVersion: number | null
    aggregateType: string | null
    aggregateId: string | null
    aggregateSeq: bigint | null
    correlationId: string | null
    occurredAt: Date | null
    archivedAt: Date | null
  }

  export type EventArchiveCountAggregateOutputType = {
    streamSeq: number
    streamId: number
    eventId: number
    eventType: number
    schemaVersion: number
    aggregateType: number
    aggregateId: number
    aggregateSeq: number
    correlationId: number
    occurredAt: number
    payloadJson: number
    archivedAt: number
    _all: number
  }


  export type EventArchiveAvgAggregateInputType = {
    streamSeq?: true
    schemaVersion?: true
    aggregateSeq?: true
  }

  export type EventArchiveSumAggregateInputType = {
    streamSeq?: true
    schemaVersion?: true
    aggregateSeq?: true
  }

  export type EventArchiveMinAggregateInputType = {
    streamSeq?: true
    streamId?: true
    eventId?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    occurredAt?: true
    archivedAt?: true
  }

  export type EventArchiveMaxAggregateInputType = {
    streamSeq?: true
    streamId?: true
    eventId?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    occurredAt?: true
    archivedAt?: true
  }

  export type EventArchiveCountAggregateInputType = {
    streamSeq?: true
    streamId?: true
    eventId?: true
    eventType?: true
    schemaVersion?: true
    aggregateType?: true
    aggregateId?: true
    aggregateSeq?: true
    correlationId?: true
    occurredAt?: true
    payloadJson?: true
    archivedAt?: true
    _all?: true
  }

  export type EventArchiveAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EventArchive to aggregate.
     */
    where?: EventArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EventArchives to fetch.
     */
    orderBy?: EventArchiveOrderByWithRelationInput | EventArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EventArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EventArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EventArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EventArchives
    **/
    _count?: true | EventArchiveCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventArchiveAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventArchiveSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventArchiveMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventArchiveMaxAggregateInputType
  }

  export type GetEventArchiveAggregateType<T extends EventArchiveAggregateArgs> = {
        [P in keyof T & keyof AggregateEventArchive]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEventArchive[P]>
      : GetScalarType<T[P], AggregateEventArchive[P]>
  }




  export type EventArchiveGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventArchiveWhereInput
    orderBy?: EventArchiveOrderByWithAggregationInput | EventArchiveOrderByWithAggregationInput[]
    by: EventArchiveScalarFieldEnum[] | EventArchiveScalarFieldEnum
    having?: EventArchiveScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventArchiveCountAggregateInputType | true
    _avg?: EventArchiveAvgAggregateInputType
    _sum?: EventArchiveSumAggregateInputType
    _min?: EventArchiveMinAggregateInputType
    _max?: EventArchiveMaxAggregateInputType
  }

  export type EventArchiveGroupByOutputType = {
    streamSeq: bigint
    streamId: string
    eventId: string
    eventType: string
    schemaVersion: number
    aggregateType: string
    aggregateId: string
    aggregateSeq: bigint
    correlationId: string
    occurredAt: Date
    payloadJson: JsonValue
    archivedAt: Date
    _count: EventArchiveCountAggregateOutputType | null
    _avg: EventArchiveAvgAggregateOutputType | null
    _sum: EventArchiveSumAggregateOutputType | null
    _min: EventArchiveMinAggregateOutputType | null
    _max: EventArchiveMaxAggregateOutputType | null
  }

  type GetEventArchiveGroupByPayload<T extends EventArchiveGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventArchiveGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventArchiveGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventArchiveGroupByOutputType[P]>
            : GetScalarType<T[P], EventArchiveGroupByOutputType[P]>
        }
      >
    >


  export type EventArchiveSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    streamSeq?: boolean
    streamId?: boolean
    eventId?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    occurredAt?: boolean
    payloadJson?: boolean
    archivedAt?: boolean
  }, ExtArgs["result"]["eventArchive"]>

  export type EventArchiveSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    streamSeq?: boolean
    streamId?: boolean
    eventId?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    occurredAt?: boolean
    payloadJson?: boolean
    archivedAt?: boolean
  }, ExtArgs["result"]["eventArchive"]>

  export type EventArchiveSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    streamSeq?: boolean
    streamId?: boolean
    eventId?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    occurredAt?: boolean
    payloadJson?: boolean
    archivedAt?: boolean
  }, ExtArgs["result"]["eventArchive"]>

  export type EventArchiveSelectScalar = {
    streamSeq?: boolean
    streamId?: boolean
    eventId?: boolean
    eventType?: boolean
    schemaVersion?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    aggregateSeq?: boolean
    correlationId?: boolean
    occurredAt?: boolean
    payloadJson?: boolean
    archivedAt?: boolean
  }

  export type EventArchiveOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"streamSeq" | "streamId" | "eventId" | "eventType" | "schemaVersion" | "aggregateType" | "aggregateId" | "aggregateSeq" | "correlationId" | "occurredAt" | "payloadJson" | "archivedAt", ExtArgs["result"]["eventArchive"]>

  export type $EventArchivePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EventArchive"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      streamSeq: bigint
      streamId: string
      eventId: string
      eventType: string
      schemaVersion: number
      aggregateType: string
      aggregateId: string
      aggregateSeq: bigint
      correlationId: string
      occurredAt: Date
      payloadJson: Prisma.JsonValue
      archivedAt: Date
    }, ExtArgs["result"]["eventArchive"]>
    composites: {}
  }

  type EventArchiveGetPayload<S extends boolean | null | undefined | EventArchiveDefaultArgs> = $Result.GetResult<Prisma.$EventArchivePayload, S>

  type EventArchiveCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EventArchiveFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventArchiveCountAggregateInputType | true
    }

  export interface EventArchiveDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EventArchive'], meta: { name: 'EventArchive' } }
    /**
     * Find zero or one EventArchive that matches the filter.
     * @param {EventArchiveFindUniqueArgs} args - Arguments to find a EventArchive
     * @example
     * // Get one EventArchive
     * const eventArchive = await prisma.eventArchive.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventArchiveFindUniqueArgs>(args: SelectSubset<T, EventArchiveFindUniqueArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EventArchive that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EventArchiveFindUniqueOrThrowArgs} args - Arguments to find a EventArchive
     * @example
     * // Get one EventArchive
     * const eventArchive = await prisma.eventArchive.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventArchiveFindUniqueOrThrowArgs>(args: SelectSubset<T, EventArchiveFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EventArchive that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveFindFirstArgs} args - Arguments to find a EventArchive
     * @example
     * // Get one EventArchive
     * const eventArchive = await prisma.eventArchive.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventArchiveFindFirstArgs>(args?: SelectSubset<T, EventArchiveFindFirstArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EventArchive that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveFindFirstOrThrowArgs} args - Arguments to find a EventArchive
     * @example
     * // Get one EventArchive
     * const eventArchive = await prisma.eventArchive.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventArchiveFindFirstOrThrowArgs>(args?: SelectSubset<T, EventArchiveFindFirstOrThrowArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EventArchives that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EventArchives
     * const eventArchives = await prisma.eventArchive.findMany()
     * 
     * // Get first 10 EventArchives
     * const eventArchives = await prisma.eventArchive.findMany({ take: 10 })
     * 
     * // Only select the `streamSeq`
     * const eventArchiveWithStreamSeqOnly = await prisma.eventArchive.findMany({ select: { streamSeq: true } })
     * 
     */
    findMany<T extends EventArchiveFindManyArgs>(args?: SelectSubset<T, EventArchiveFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EventArchive.
     * @param {EventArchiveCreateArgs} args - Arguments to create a EventArchive.
     * @example
     * // Create one EventArchive
     * const EventArchive = await prisma.eventArchive.create({
     *   data: {
     *     // ... data to create a EventArchive
     *   }
     * })
     * 
     */
    create<T extends EventArchiveCreateArgs>(args: SelectSubset<T, EventArchiveCreateArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EventArchives.
     * @param {EventArchiveCreateManyArgs} args - Arguments to create many EventArchives.
     * @example
     * // Create many EventArchives
     * const eventArchive = await prisma.eventArchive.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EventArchiveCreateManyArgs>(args?: SelectSubset<T, EventArchiveCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EventArchives and returns the data saved in the database.
     * @param {EventArchiveCreateManyAndReturnArgs} args - Arguments to create many EventArchives.
     * @example
     * // Create many EventArchives
     * const eventArchive = await prisma.eventArchive.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EventArchives and only return the `streamSeq`
     * const eventArchiveWithStreamSeqOnly = await prisma.eventArchive.createManyAndReturn({
     *   select: { streamSeq: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EventArchiveCreateManyAndReturnArgs>(args?: SelectSubset<T, EventArchiveCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EventArchive.
     * @param {EventArchiveDeleteArgs} args - Arguments to delete one EventArchive.
     * @example
     * // Delete one EventArchive
     * const EventArchive = await prisma.eventArchive.delete({
     *   where: {
     *     // ... filter to delete one EventArchive
     *   }
     * })
     * 
     */
    delete<T extends EventArchiveDeleteArgs>(args: SelectSubset<T, EventArchiveDeleteArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EventArchive.
     * @param {EventArchiveUpdateArgs} args - Arguments to update one EventArchive.
     * @example
     * // Update one EventArchive
     * const eventArchive = await prisma.eventArchive.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EventArchiveUpdateArgs>(args: SelectSubset<T, EventArchiveUpdateArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EventArchives.
     * @param {EventArchiveDeleteManyArgs} args - Arguments to filter EventArchives to delete.
     * @example
     * // Delete a few EventArchives
     * const { count } = await prisma.eventArchive.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EventArchiveDeleteManyArgs>(args?: SelectSubset<T, EventArchiveDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EventArchives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EventArchives
     * const eventArchive = await prisma.eventArchive.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EventArchiveUpdateManyArgs>(args: SelectSubset<T, EventArchiveUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EventArchives and returns the data updated in the database.
     * @param {EventArchiveUpdateManyAndReturnArgs} args - Arguments to update many EventArchives.
     * @example
     * // Update many EventArchives
     * const eventArchive = await prisma.eventArchive.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EventArchives and only return the `streamSeq`
     * const eventArchiveWithStreamSeqOnly = await prisma.eventArchive.updateManyAndReturn({
     *   select: { streamSeq: true },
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
    updateManyAndReturn<T extends EventArchiveUpdateManyAndReturnArgs>(args: SelectSubset<T, EventArchiveUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EventArchive.
     * @param {EventArchiveUpsertArgs} args - Arguments to update or create a EventArchive.
     * @example
     * // Update or create a EventArchive
     * const eventArchive = await prisma.eventArchive.upsert({
     *   create: {
     *     // ... data to create a EventArchive
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EventArchive we want to update
     *   }
     * })
     */
    upsert<T extends EventArchiveUpsertArgs>(args: SelectSubset<T, EventArchiveUpsertArgs<ExtArgs>>): Prisma__EventArchiveClient<$Result.GetResult<Prisma.$EventArchivePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EventArchives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveCountArgs} args - Arguments to filter EventArchives to count.
     * @example
     * // Count the number of EventArchives
     * const count = await prisma.eventArchive.count({
     *   where: {
     *     // ... the filter for the EventArchives we want to count
     *   }
     * })
    **/
    count<T extends EventArchiveCountArgs>(
      args?: Subset<T, EventArchiveCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventArchiveCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EventArchive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EventArchiveAggregateArgs>(args: Subset<T, EventArchiveAggregateArgs>): Prisma.PrismaPromise<GetEventArchiveAggregateType<T>>

    /**
     * Group by EventArchive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventArchiveGroupByArgs} args - Group by arguments.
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
      T extends EventArchiveGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EventArchiveGroupByArgs['orderBy'] }
        : { orderBy?: EventArchiveGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, EventArchiveGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventArchiveGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EventArchive model
   */
  readonly fields: EventArchiveFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EventArchive.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EventArchiveClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the EventArchive model
   */
  interface EventArchiveFieldRefs {
    readonly streamSeq: FieldRef<"EventArchive", 'BigInt'>
    readonly streamId: FieldRef<"EventArchive", 'String'>
    readonly eventId: FieldRef<"EventArchive", 'String'>
    readonly eventType: FieldRef<"EventArchive", 'String'>
    readonly schemaVersion: FieldRef<"EventArchive", 'Int'>
    readonly aggregateType: FieldRef<"EventArchive", 'String'>
    readonly aggregateId: FieldRef<"EventArchive", 'String'>
    readonly aggregateSeq: FieldRef<"EventArchive", 'BigInt'>
    readonly correlationId: FieldRef<"EventArchive", 'String'>
    readonly occurredAt: FieldRef<"EventArchive", 'DateTime'>
    readonly payloadJson: FieldRef<"EventArchive", 'Json'>
    readonly archivedAt: FieldRef<"EventArchive", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EventArchive findUnique
   */
  export type EventArchiveFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter, which EventArchive to fetch.
     */
    where: EventArchiveWhereUniqueInput
  }

  /**
   * EventArchive findUniqueOrThrow
   */
  export type EventArchiveFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter, which EventArchive to fetch.
     */
    where: EventArchiveWhereUniqueInput
  }

  /**
   * EventArchive findFirst
   */
  export type EventArchiveFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter, which EventArchive to fetch.
     */
    where?: EventArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EventArchives to fetch.
     */
    orderBy?: EventArchiveOrderByWithRelationInput | EventArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EventArchives.
     */
    cursor?: EventArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EventArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EventArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EventArchives.
     */
    distinct?: EventArchiveScalarFieldEnum | EventArchiveScalarFieldEnum[]
  }

  /**
   * EventArchive findFirstOrThrow
   */
  export type EventArchiveFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter, which EventArchive to fetch.
     */
    where?: EventArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EventArchives to fetch.
     */
    orderBy?: EventArchiveOrderByWithRelationInput | EventArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EventArchives.
     */
    cursor?: EventArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EventArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EventArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EventArchives.
     */
    distinct?: EventArchiveScalarFieldEnum | EventArchiveScalarFieldEnum[]
  }

  /**
   * EventArchive findMany
   */
  export type EventArchiveFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter, which EventArchives to fetch.
     */
    where?: EventArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EventArchives to fetch.
     */
    orderBy?: EventArchiveOrderByWithRelationInput | EventArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EventArchives.
     */
    cursor?: EventArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EventArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EventArchives.
     */
    skip?: number
    distinct?: EventArchiveScalarFieldEnum | EventArchiveScalarFieldEnum[]
  }

  /**
   * EventArchive create
   */
  export type EventArchiveCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * The data needed to create a EventArchive.
     */
    data: XOR<EventArchiveCreateInput, EventArchiveUncheckedCreateInput>
  }

  /**
   * EventArchive createMany
   */
  export type EventArchiveCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EventArchives.
     */
    data: EventArchiveCreateManyInput | EventArchiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EventArchive createManyAndReturn
   */
  export type EventArchiveCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * The data used to create many EventArchives.
     */
    data: EventArchiveCreateManyInput | EventArchiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EventArchive update
   */
  export type EventArchiveUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * The data needed to update a EventArchive.
     */
    data: XOR<EventArchiveUpdateInput, EventArchiveUncheckedUpdateInput>
    /**
     * Choose, which EventArchive to update.
     */
    where: EventArchiveWhereUniqueInput
  }

  /**
   * EventArchive updateMany
   */
  export type EventArchiveUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EventArchives.
     */
    data: XOR<EventArchiveUpdateManyMutationInput, EventArchiveUncheckedUpdateManyInput>
    /**
     * Filter which EventArchives to update
     */
    where?: EventArchiveWhereInput
    /**
     * Limit how many EventArchives to update.
     */
    limit?: number
  }

  /**
   * EventArchive updateManyAndReturn
   */
  export type EventArchiveUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * The data used to update EventArchives.
     */
    data: XOR<EventArchiveUpdateManyMutationInput, EventArchiveUncheckedUpdateManyInput>
    /**
     * Filter which EventArchives to update
     */
    where?: EventArchiveWhereInput
    /**
     * Limit how many EventArchives to update.
     */
    limit?: number
  }

  /**
   * EventArchive upsert
   */
  export type EventArchiveUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * The filter to search for the EventArchive to update in case it exists.
     */
    where: EventArchiveWhereUniqueInput
    /**
     * In case the EventArchive found by the `where` argument doesn't exist, create a new EventArchive with this data.
     */
    create: XOR<EventArchiveCreateInput, EventArchiveUncheckedCreateInput>
    /**
     * In case the EventArchive was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EventArchiveUpdateInput, EventArchiveUncheckedUpdateInput>
  }

  /**
   * EventArchive delete
   */
  export type EventArchiveDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
    /**
     * Filter which EventArchive to delete.
     */
    where: EventArchiveWhereUniqueInput
  }

  /**
   * EventArchive deleteMany
   */
  export type EventArchiveDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EventArchives to delete
     */
    where?: EventArchiveWhereInput
    /**
     * Limit how many EventArchives to delete.
     */
    limit?: number
  }

  /**
   * EventArchive without action
   */
  export type EventArchiveDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventArchive
     */
    select?: EventArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EventArchive
     */
    omit?: EventArchiveOmit<ExtArgs> | null
  }


  /**
   * Model ReplayCheckpoint
   */

  export type AggregateReplayCheckpoint = {
    _count: ReplayCheckpointCountAggregateOutputType | null
    _avg: ReplayCheckpointAvgAggregateOutputType | null
    _sum: ReplayCheckpointSumAggregateOutputType | null
    _min: ReplayCheckpointMinAggregateOutputType | null
    _max: ReplayCheckpointMaxAggregateOutputType | null
  }

  export type ReplayCheckpointAvgAggregateOutputType = {
    lastStreamSeq: number | null
  }

  export type ReplayCheckpointSumAggregateOutputType = {
    lastStreamSeq: bigint | null
  }

  export type ReplayCheckpointMinAggregateOutputType = {
    projectorName: string | null
    lastStreamId: string | null
    lastStreamSeq: bigint | null
    status: string | null
    updatedAt: Date | null
  }

  export type ReplayCheckpointMaxAggregateOutputType = {
    projectorName: string | null
    lastStreamId: string | null
    lastStreamSeq: bigint | null
    status: string | null
    updatedAt: Date | null
  }

  export type ReplayCheckpointCountAggregateOutputType = {
    projectorName: number
    lastStreamId: number
    lastStreamSeq: number
    status: number
    updatedAt: number
    _all: number
  }


  export type ReplayCheckpointAvgAggregateInputType = {
    lastStreamSeq?: true
  }

  export type ReplayCheckpointSumAggregateInputType = {
    lastStreamSeq?: true
  }

  export type ReplayCheckpointMinAggregateInputType = {
    projectorName?: true
    lastStreamId?: true
    lastStreamSeq?: true
    status?: true
    updatedAt?: true
  }

  export type ReplayCheckpointMaxAggregateInputType = {
    projectorName?: true
    lastStreamId?: true
    lastStreamSeq?: true
    status?: true
    updatedAt?: true
  }

  export type ReplayCheckpointCountAggregateInputType = {
    projectorName?: true
    lastStreamId?: true
    lastStreamSeq?: true
    status?: true
    updatedAt?: true
    _all?: true
  }

  export type ReplayCheckpointAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReplayCheckpoint to aggregate.
     */
    where?: ReplayCheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReplayCheckpoints to fetch.
     */
    orderBy?: ReplayCheckpointOrderByWithRelationInput | ReplayCheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReplayCheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReplayCheckpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReplayCheckpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ReplayCheckpoints
    **/
    _count?: true | ReplayCheckpointCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReplayCheckpointAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReplayCheckpointSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReplayCheckpointMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReplayCheckpointMaxAggregateInputType
  }

  export type GetReplayCheckpointAggregateType<T extends ReplayCheckpointAggregateArgs> = {
        [P in keyof T & keyof AggregateReplayCheckpoint]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReplayCheckpoint[P]>
      : GetScalarType<T[P], AggregateReplayCheckpoint[P]>
  }




  export type ReplayCheckpointGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReplayCheckpointWhereInput
    orderBy?: ReplayCheckpointOrderByWithAggregationInput | ReplayCheckpointOrderByWithAggregationInput[]
    by: ReplayCheckpointScalarFieldEnum[] | ReplayCheckpointScalarFieldEnum
    having?: ReplayCheckpointScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReplayCheckpointCountAggregateInputType | true
    _avg?: ReplayCheckpointAvgAggregateInputType
    _sum?: ReplayCheckpointSumAggregateInputType
    _min?: ReplayCheckpointMinAggregateInputType
    _max?: ReplayCheckpointMaxAggregateInputType
  }

  export type ReplayCheckpointGroupByOutputType = {
    projectorName: string
    lastStreamId: string
    lastStreamSeq: bigint
    status: string
    updatedAt: Date
    _count: ReplayCheckpointCountAggregateOutputType | null
    _avg: ReplayCheckpointAvgAggregateOutputType | null
    _sum: ReplayCheckpointSumAggregateOutputType | null
    _min: ReplayCheckpointMinAggregateOutputType | null
    _max: ReplayCheckpointMaxAggregateOutputType | null
  }

  type GetReplayCheckpointGroupByPayload<T extends ReplayCheckpointGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReplayCheckpointGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReplayCheckpointGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReplayCheckpointGroupByOutputType[P]>
            : GetScalarType<T[P], ReplayCheckpointGroupByOutputType[P]>
        }
      >
    >


  export type ReplayCheckpointSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    projectorName?: boolean
    lastStreamId?: boolean
    lastStreamSeq?: boolean
    status?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["replayCheckpoint"]>

  export type ReplayCheckpointSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    projectorName?: boolean
    lastStreamId?: boolean
    lastStreamSeq?: boolean
    status?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["replayCheckpoint"]>

  export type ReplayCheckpointSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    projectorName?: boolean
    lastStreamId?: boolean
    lastStreamSeq?: boolean
    status?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["replayCheckpoint"]>

  export type ReplayCheckpointSelectScalar = {
    projectorName?: boolean
    lastStreamId?: boolean
    lastStreamSeq?: boolean
    status?: boolean
    updatedAt?: boolean
  }

  export type ReplayCheckpointOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"projectorName" | "lastStreamId" | "lastStreamSeq" | "status" | "updatedAt", ExtArgs["result"]["replayCheckpoint"]>

  export type $ReplayCheckpointPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReplayCheckpoint"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      projectorName: string
      lastStreamId: string
      lastStreamSeq: bigint
      status: string
      updatedAt: Date
    }, ExtArgs["result"]["replayCheckpoint"]>
    composites: {}
  }

  type ReplayCheckpointGetPayload<S extends boolean | null | undefined | ReplayCheckpointDefaultArgs> = $Result.GetResult<Prisma.$ReplayCheckpointPayload, S>

  type ReplayCheckpointCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReplayCheckpointFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReplayCheckpointCountAggregateInputType | true
    }

  export interface ReplayCheckpointDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReplayCheckpoint'], meta: { name: 'ReplayCheckpoint' } }
    /**
     * Find zero or one ReplayCheckpoint that matches the filter.
     * @param {ReplayCheckpointFindUniqueArgs} args - Arguments to find a ReplayCheckpoint
     * @example
     * // Get one ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReplayCheckpointFindUniqueArgs>(args: SelectSubset<T, ReplayCheckpointFindUniqueArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ReplayCheckpoint that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReplayCheckpointFindUniqueOrThrowArgs} args - Arguments to find a ReplayCheckpoint
     * @example
     * // Get one ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReplayCheckpointFindUniqueOrThrowArgs>(args: SelectSubset<T, ReplayCheckpointFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReplayCheckpoint that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointFindFirstArgs} args - Arguments to find a ReplayCheckpoint
     * @example
     * // Get one ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReplayCheckpointFindFirstArgs>(args?: SelectSubset<T, ReplayCheckpointFindFirstArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReplayCheckpoint that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointFindFirstOrThrowArgs} args - Arguments to find a ReplayCheckpoint
     * @example
     * // Get one ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReplayCheckpointFindFirstOrThrowArgs>(args?: SelectSubset<T, ReplayCheckpointFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ReplayCheckpoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReplayCheckpoints
     * const replayCheckpoints = await prisma.replayCheckpoint.findMany()
     * 
     * // Get first 10 ReplayCheckpoints
     * const replayCheckpoints = await prisma.replayCheckpoint.findMany({ take: 10 })
     * 
     * // Only select the `projectorName`
     * const replayCheckpointWithProjectorNameOnly = await prisma.replayCheckpoint.findMany({ select: { projectorName: true } })
     * 
     */
    findMany<T extends ReplayCheckpointFindManyArgs>(args?: SelectSubset<T, ReplayCheckpointFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ReplayCheckpoint.
     * @param {ReplayCheckpointCreateArgs} args - Arguments to create a ReplayCheckpoint.
     * @example
     * // Create one ReplayCheckpoint
     * const ReplayCheckpoint = await prisma.replayCheckpoint.create({
     *   data: {
     *     // ... data to create a ReplayCheckpoint
     *   }
     * })
     * 
     */
    create<T extends ReplayCheckpointCreateArgs>(args: SelectSubset<T, ReplayCheckpointCreateArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ReplayCheckpoints.
     * @param {ReplayCheckpointCreateManyArgs} args - Arguments to create many ReplayCheckpoints.
     * @example
     * // Create many ReplayCheckpoints
     * const replayCheckpoint = await prisma.replayCheckpoint.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReplayCheckpointCreateManyArgs>(args?: SelectSubset<T, ReplayCheckpointCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReplayCheckpoints and returns the data saved in the database.
     * @param {ReplayCheckpointCreateManyAndReturnArgs} args - Arguments to create many ReplayCheckpoints.
     * @example
     * // Create many ReplayCheckpoints
     * const replayCheckpoint = await prisma.replayCheckpoint.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ReplayCheckpoints and only return the `projectorName`
     * const replayCheckpointWithProjectorNameOnly = await prisma.replayCheckpoint.createManyAndReturn({
     *   select: { projectorName: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReplayCheckpointCreateManyAndReturnArgs>(args?: SelectSubset<T, ReplayCheckpointCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ReplayCheckpoint.
     * @param {ReplayCheckpointDeleteArgs} args - Arguments to delete one ReplayCheckpoint.
     * @example
     * // Delete one ReplayCheckpoint
     * const ReplayCheckpoint = await prisma.replayCheckpoint.delete({
     *   where: {
     *     // ... filter to delete one ReplayCheckpoint
     *   }
     * })
     * 
     */
    delete<T extends ReplayCheckpointDeleteArgs>(args: SelectSubset<T, ReplayCheckpointDeleteArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ReplayCheckpoint.
     * @param {ReplayCheckpointUpdateArgs} args - Arguments to update one ReplayCheckpoint.
     * @example
     * // Update one ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReplayCheckpointUpdateArgs>(args: SelectSubset<T, ReplayCheckpointUpdateArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ReplayCheckpoints.
     * @param {ReplayCheckpointDeleteManyArgs} args - Arguments to filter ReplayCheckpoints to delete.
     * @example
     * // Delete a few ReplayCheckpoints
     * const { count } = await prisma.replayCheckpoint.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReplayCheckpointDeleteManyArgs>(args?: SelectSubset<T, ReplayCheckpointDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReplayCheckpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReplayCheckpoints
     * const replayCheckpoint = await prisma.replayCheckpoint.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReplayCheckpointUpdateManyArgs>(args: SelectSubset<T, ReplayCheckpointUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReplayCheckpoints and returns the data updated in the database.
     * @param {ReplayCheckpointUpdateManyAndReturnArgs} args - Arguments to update many ReplayCheckpoints.
     * @example
     * // Update many ReplayCheckpoints
     * const replayCheckpoint = await prisma.replayCheckpoint.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ReplayCheckpoints and only return the `projectorName`
     * const replayCheckpointWithProjectorNameOnly = await prisma.replayCheckpoint.updateManyAndReturn({
     *   select: { projectorName: true },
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
    updateManyAndReturn<T extends ReplayCheckpointUpdateManyAndReturnArgs>(args: SelectSubset<T, ReplayCheckpointUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ReplayCheckpoint.
     * @param {ReplayCheckpointUpsertArgs} args - Arguments to update or create a ReplayCheckpoint.
     * @example
     * // Update or create a ReplayCheckpoint
     * const replayCheckpoint = await prisma.replayCheckpoint.upsert({
     *   create: {
     *     // ... data to create a ReplayCheckpoint
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReplayCheckpoint we want to update
     *   }
     * })
     */
    upsert<T extends ReplayCheckpointUpsertArgs>(args: SelectSubset<T, ReplayCheckpointUpsertArgs<ExtArgs>>): Prisma__ReplayCheckpointClient<$Result.GetResult<Prisma.$ReplayCheckpointPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ReplayCheckpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointCountArgs} args - Arguments to filter ReplayCheckpoints to count.
     * @example
     * // Count the number of ReplayCheckpoints
     * const count = await prisma.replayCheckpoint.count({
     *   where: {
     *     // ... the filter for the ReplayCheckpoints we want to count
     *   }
     * })
    **/
    count<T extends ReplayCheckpointCountArgs>(
      args?: Subset<T, ReplayCheckpointCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReplayCheckpointCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReplayCheckpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReplayCheckpointAggregateArgs>(args: Subset<T, ReplayCheckpointAggregateArgs>): Prisma.PrismaPromise<GetReplayCheckpointAggregateType<T>>

    /**
     * Group by ReplayCheckpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReplayCheckpointGroupByArgs} args - Group by arguments.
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
      T extends ReplayCheckpointGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReplayCheckpointGroupByArgs['orderBy'] }
        : { orderBy?: ReplayCheckpointGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReplayCheckpointGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReplayCheckpointGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReplayCheckpoint model
   */
  readonly fields: ReplayCheckpointFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReplayCheckpoint.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReplayCheckpointClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ReplayCheckpoint model
   */
  interface ReplayCheckpointFieldRefs {
    readonly projectorName: FieldRef<"ReplayCheckpoint", 'String'>
    readonly lastStreamId: FieldRef<"ReplayCheckpoint", 'String'>
    readonly lastStreamSeq: FieldRef<"ReplayCheckpoint", 'BigInt'>
    readonly status: FieldRef<"ReplayCheckpoint", 'String'>
    readonly updatedAt: FieldRef<"ReplayCheckpoint", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ReplayCheckpoint findUnique
   */
  export type ReplayCheckpointFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter, which ReplayCheckpoint to fetch.
     */
    where: ReplayCheckpointWhereUniqueInput
  }

  /**
   * ReplayCheckpoint findUniqueOrThrow
   */
  export type ReplayCheckpointFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter, which ReplayCheckpoint to fetch.
     */
    where: ReplayCheckpointWhereUniqueInput
  }

  /**
   * ReplayCheckpoint findFirst
   */
  export type ReplayCheckpointFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter, which ReplayCheckpoint to fetch.
     */
    where?: ReplayCheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReplayCheckpoints to fetch.
     */
    orderBy?: ReplayCheckpointOrderByWithRelationInput | ReplayCheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReplayCheckpoints.
     */
    cursor?: ReplayCheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReplayCheckpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReplayCheckpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReplayCheckpoints.
     */
    distinct?: ReplayCheckpointScalarFieldEnum | ReplayCheckpointScalarFieldEnum[]
  }

  /**
   * ReplayCheckpoint findFirstOrThrow
   */
  export type ReplayCheckpointFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter, which ReplayCheckpoint to fetch.
     */
    where?: ReplayCheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReplayCheckpoints to fetch.
     */
    orderBy?: ReplayCheckpointOrderByWithRelationInput | ReplayCheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReplayCheckpoints.
     */
    cursor?: ReplayCheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReplayCheckpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReplayCheckpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReplayCheckpoints.
     */
    distinct?: ReplayCheckpointScalarFieldEnum | ReplayCheckpointScalarFieldEnum[]
  }

  /**
   * ReplayCheckpoint findMany
   */
  export type ReplayCheckpointFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter, which ReplayCheckpoints to fetch.
     */
    where?: ReplayCheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReplayCheckpoints to fetch.
     */
    orderBy?: ReplayCheckpointOrderByWithRelationInput | ReplayCheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ReplayCheckpoints.
     */
    cursor?: ReplayCheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReplayCheckpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReplayCheckpoints.
     */
    skip?: number
    distinct?: ReplayCheckpointScalarFieldEnum | ReplayCheckpointScalarFieldEnum[]
  }

  /**
   * ReplayCheckpoint create
   */
  export type ReplayCheckpointCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * The data needed to create a ReplayCheckpoint.
     */
    data: XOR<ReplayCheckpointCreateInput, ReplayCheckpointUncheckedCreateInput>
  }

  /**
   * ReplayCheckpoint createMany
   */
  export type ReplayCheckpointCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReplayCheckpoints.
     */
    data: ReplayCheckpointCreateManyInput | ReplayCheckpointCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReplayCheckpoint createManyAndReturn
   */
  export type ReplayCheckpointCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * The data used to create many ReplayCheckpoints.
     */
    data: ReplayCheckpointCreateManyInput | ReplayCheckpointCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReplayCheckpoint update
   */
  export type ReplayCheckpointUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * The data needed to update a ReplayCheckpoint.
     */
    data: XOR<ReplayCheckpointUpdateInput, ReplayCheckpointUncheckedUpdateInput>
    /**
     * Choose, which ReplayCheckpoint to update.
     */
    where: ReplayCheckpointWhereUniqueInput
  }

  /**
   * ReplayCheckpoint updateMany
   */
  export type ReplayCheckpointUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReplayCheckpoints.
     */
    data: XOR<ReplayCheckpointUpdateManyMutationInput, ReplayCheckpointUncheckedUpdateManyInput>
    /**
     * Filter which ReplayCheckpoints to update
     */
    where?: ReplayCheckpointWhereInput
    /**
     * Limit how many ReplayCheckpoints to update.
     */
    limit?: number
  }

  /**
   * ReplayCheckpoint updateManyAndReturn
   */
  export type ReplayCheckpointUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * The data used to update ReplayCheckpoints.
     */
    data: XOR<ReplayCheckpointUpdateManyMutationInput, ReplayCheckpointUncheckedUpdateManyInput>
    /**
     * Filter which ReplayCheckpoints to update
     */
    where?: ReplayCheckpointWhereInput
    /**
     * Limit how many ReplayCheckpoints to update.
     */
    limit?: number
  }

  /**
   * ReplayCheckpoint upsert
   */
  export type ReplayCheckpointUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * The filter to search for the ReplayCheckpoint to update in case it exists.
     */
    where: ReplayCheckpointWhereUniqueInput
    /**
     * In case the ReplayCheckpoint found by the `where` argument doesn't exist, create a new ReplayCheckpoint with this data.
     */
    create: XOR<ReplayCheckpointCreateInput, ReplayCheckpointUncheckedCreateInput>
    /**
     * In case the ReplayCheckpoint was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReplayCheckpointUpdateInput, ReplayCheckpointUncheckedUpdateInput>
  }

  /**
   * ReplayCheckpoint delete
   */
  export type ReplayCheckpointDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
    /**
     * Filter which ReplayCheckpoint to delete.
     */
    where: ReplayCheckpointWhereUniqueInput
  }

  /**
   * ReplayCheckpoint deleteMany
   */
  export type ReplayCheckpointDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReplayCheckpoints to delete
     */
    where?: ReplayCheckpointWhereInput
    /**
     * Limit how many ReplayCheckpoints to delete.
     */
    limit?: number
  }

  /**
   * ReplayCheckpoint without action
   */
  export type ReplayCheckpointDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReplayCheckpoint
     */
    select?: ReplayCheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReplayCheckpoint
     */
    omit?: ReplayCheckpointOmit<ExtArgs> | null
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


  export const CandidateResultInputScalarFieldEnum: {
    applicantId: 'applicantId',
    fullName: 'fullName',
    dob: 'dob',
    deptPreferences: 'deptPreferences',
    shiftId: 'shiftId',
    rawScore: 'rawScore',
    normalisedScore: 'normalisedScore',
    wrongCount: 'wrongCount',
    disposition: 'disposition',
    scoreLineageJson: 'scoreLineageJson',
    updatedAt: 'updatedAt'
  };

  export type CandidateResultInputScalarFieldEnum = (typeof CandidateResultInputScalarFieldEnum)[keyof typeof CandidateResultInputScalarFieldEnum]


  export const DepartmentPostScalarFieldEnum: {
    departmentId: 'departmentId',
    departmentName: 'departmentName',
    quotaCount: 'quotaCount'
  };

  export type DepartmentPostScalarFieldEnum = (typeof DepartmentPostScalarFieldEnum)[keyof typeof DepartmentPostScalarFieldEnum]


  export const ResultPublicationScalarFieldEnum: {
    id: 'id',
    status: 'status',
    preparedRevision: 'preparedRevision',
    scheduledRevision: 'scheduledRevision',
    activeRevision: 'activeRevision',
    scheduledPublishedAt: 'scheduledPublishedAt',
    publishedAt: 'publishedAt',
    completenessVerified: 'completenessVerified',
    updatedAt: 'updatedAt'
  };

  export type ResultPublicationScalarFieldEnum = (typeof ResultPublicationScalarFieldEnum)[keyof typeof ResultPublicationScalarFieldEnum]


  export const ResultRevisionScalarFieldEnum: {
    revisionNumber: 'revisionNumber',
    answerKeyVersionMap: 'answerKeyVersionMap',
    normalisationVerId: 'normalisationVerId',
    reasonCode: 'reasonCode',
    explanation: 'explanation',
    meritChecksum: 'meritChecksum',
    publishedAt: 'publishedAt',
    createdAt: 'createdAt'
  };

  export type ResultRevisionScalarFieldEnum = (typeof ResultRevisionScalarFieldEnum)[keyof typeof ResultRevisionScalarFieldEnum]


  export const MeritEntryScalarFieldEnum: {
    revisionNumber: 'revisionNumber',
    applicantId: 'applicantId',
    fullName: 'fullName',
    rank: 'rank',
    normalisedScore: 'normalisedScore',
    rawScore: 'rawScore',
    wrongCount: 'wrongCount',
    dob: 'dob',
    selectedDeptId: 'selectedDeptId',
    scoreLineageJson: 'scoreLineageJson'
  };

  export type MeritEntryScalarFieldEnum = (typeof MeritEntryScalarFieldEnum)[keyof typeof MeritEntryScalarFieldEnum]


  export const DepartmentSelectionScalarFieldEnum: {
    revisionNumber: 'revisionNumber',
    departmentId: 'departmentId',
    applicantId: 'applicantId',
    rank: 'rank',
    status: 'status'
  };

  export type DepartmentSelectionScalarFieldEnum = (typeof DepartmentSelectionScalarFieldEnum)[keyof typeof DepartmentSelectionScalarFieldEnum]


  export const EventArchiveScalarFieldEnum: {
    streamSeq: 'streamSeq',
    streamId: 'streamId',
    eventId: 'eventId',
    eventType: 'eventType',
    schemaVersion: 'schemaVersion',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    aggregateSeq: 'aggregateSeq',
    correlationId: 'correlationId',
    occurredAt: 'occurredAt',
    payloadJson: 'payloadJson',
    archivedAt: 'archivedAt'
  };

  export type EventArchiveScalarFieldEnum = (typeof EventArchiveScalarFieldEnum)[keyof typeof EventArchiveScalarFieldEnum]


  export const ReplayCheckpointScalarFieldEnum: {
    projectorName: 'projectorName',
    lastStreamId: 'lastStreamId',
    lastStreamSeq: 'lastStreamSeq',
    status: 'status',
    updatedAt: 'updatedAt'
  };

  export type ReplayCheckpointScalarFieldEnum = (typeof ReplayCheckpointScalarFieldEnum)[keyof typeof ReplayCheckpointScalarFieldEnum]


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


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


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
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'PublicationStatus'
   */
  export type EnumPublicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PublicationStatus'>
    


  /**
   * Reference to a field of type 'PublicationStatus[]'
   */
  export type ListEnumPublicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PublicationStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'SelectionStatus'
   */
  export type EnumSelectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SelectionStatus'>
    


  /**
   * Reference to a field of type 'SelectionStatus[]'
   */
  export type ListEnumSelectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SelectionStatus[]'>
    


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


  export type CandidateResultInputWhereInput = {
    AND?: CandidateResultInputWhereInput | CandidateResultInputWhereInput[]
    OR?: CandidateResultInputWhereInput[]
    NOT?: CandidateResultInputWhereInput | CandidateResultInputWhereInput[]
    applicantId?: UuidFilter<"CandidateResultInput"> | string
    fullName?: StringNullableFilter<"CandidateResultInput"> | string | null
    dob?: DateTimeFilter<"CandidateResultInput"> | Date | string
    deptPreferences?: JsonFilter<"CandidateResultInput">
    shiftId?: IntNullableFilter<"CandidateResultInput"> | number | null
    rawScore?: DecimalNullableFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: DecimalNullableFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    wrongCount?: IntNullableFilter<"CandidateResultInput"> | number | null
    disposition?: StringNullableFilter<"CandidateResultInput"> | string | null
    scoreLineageJson?: JsonNullableFilter<"CandidateResultInput">
    updatedAt?: DateTimeFilter<"CandidateResultInput"> | Date | string
  }

  export type CandidateResultInputOrderByWithRelationInput = {
    applicantId?: SortOrder
    fullName?: SortOrderInput | SortOrder
    dob?: SortOrder
    deptPreferences?: SortOrder
    shiftId?: SortOrderInput | SortOrder
    rawScore?: SortOrderInput | SortOrder
    normalisedScore?: SortOrderInput | SortOrder
    wrongCount?: SortOrderInput | SortOrder
    disposition?: SortOrderInput | SortOrder
    scoreLineageJson?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateResultInputWhereUniqueInput = Prisma.AtLeast<{
    applicantId?: string
    AND?: CandidateResultInputWhereInput | CandidateResultInputWhereInput[]
    OR?: CandidateResultInputWhereInput[]
    NOT?: CandidateResultInputWhereInput | CandidateResultInputWhereInput[]
    fullName?: StringNullableFilter<"CandidateResultInput"> | string | null
    dob?: DateTimeFilter<"CandidateResultInput"> | Date | string
    deptPreferences?: JsonFilter<"CandidateResultInput">
    shiftId?: IntNullableFilter<"CandidateResultInput"> | number | null
    rawScore?: DecimalNullableFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: DecimalNullableFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    wrongCount?: IntNullableFilter<"CandidateResultInput"> | number | null
    disposition?: StringNullableFilter<"CandidateResultInput"> | string | null
    scoreLineageJson?: JsonNullableFilter<"CandidateResultInput">
    updatedAt?: DateTimeFilter<"CandidateResultInput"> | Date | string
  }, "applicantId">

  export type CandidateResultInputOrderByWithAggregationInput = {
    applicantId?: SortOrder
    fullName?: SortOrderInput | SortOrder
    dob?: SortOrder
    deptPreferences?: SortOrder
    shiftId?: SortOrderInput | SortOrder
    rawScore?: SortOrderInput | SortOrder
    normalisedScore?: SortOrderInput | SortOrder
    wrongCount?: SortOrderInput | SortOrder
    disposition?: SortOrderInput | SortOrder
    scoreLineageJson?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: CandidateResultInputCountOrderByAggregateInput
    _avg?: CandidateResultInputAvgOrderByAggregateInput
    _max?: CandidateResultInputMaxOrderByAggregateInput
    _min?: CandidateResultInputMinOrderByAggregateInput
    _sum?: CandidateResultInputSumOrderByAggregateInput
  }

  export type CandidateResultInputScalarWhereWithAggregatesInput = {
    AND?: CandidateResultInputScalarWhereWithAggregatesInput | CandidateResultInputScalarWhereWithAggregatesInput[]
    OR?: CandidateResultInputScalarWhereWithAggregatesInput[]
    NOT?: CandidateResultInputScalarWhereWithAggregatesInput | CandidateResultInputScalarWhereWithAggregatesInput[]
    applicantId?: UuidWithAggregatesFilter<"CandidateResultInput"> | string
    fullName?: StringNullableWithAggregatesFilter<"CandidateResultInput"> | string | null
    dob?: DateTimeWithAggregatesFilter<"CandidateResultInput"> | Date | string
    deptPreferences?: JsonWithAggregatesFilter<"CandidateResultInput">
    shiftId?: IntNullableWithAggregatesFilter<"CandidateResultInput"> | number | null
    rawScore?: DecimalNullableWithAggregatesFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: DecimalNullableWithAggregatesFilter<"CandidateResultInput"> | Decimal | DecimalJsLike | number | string | null
    wrongCount?: IntNullableWithAggregatesFilter<"CandidateResultInput"> | number | null
    disposition?: StringNullableWithAggregatesFilter<"CandidateResultInput"> | string | null
    scoreLineageJson?: JsonNullableWithAggregatesFilter<"CandidateResultInput">
    updatedAt?: DateTimeWithAggregatesFilter<"CandidateResultInput"> | Date | string
  }

  export type DepartmentPostWhereInput = {
    AND?: DepartmentPostWhereInput | DepartmentPostWhereInput[]
    OR?: DepartmentPostWhereInput[]
    NOT?: DepartmentPostWhereInput | DepartmentPostWhereInput[]
    departmentId?: StringFilter<"DepartmentPost"> | string
    departmentName?: StringFilter<"DepartmentPost"> | string
    quotaCount?: IntFilter<"DepartmentPost"> | number
  }

  export type DepartmentPostOrderByWithRelationInput = {
    departmentId?: SortOrder
    departmentName?: SortOrder
    quotaCount?: SortOrder
  }

  export type DepartmentPostWhereUniqueInput = Prisma.AtLeast<{
    departmentId?: string
    AND?: DepartmentPostWhereInput | DepartmentPostWhereInput[]
    OR?: DepartmentPostWhereInput[]
    NOT?: DepartmentPostWhereInput | DepartmentPostWhereInput[]
    departmentName?: StringFilter<"DepartmentPost"> | string
    quotaCount?: IntFilter<"DepartmentPost"> | number
  }, "departmentId">

  export type DepartmentPostOrderByWithAggregationInput = {
    departmentId?: SortOrder
    departmentName?: SortOrder
    quotaCount?: SortOrder
    _count?: DepartmentPostCountOrderByAggregateInput
    _avg?: DepartmentPostAvgOrderByAggregateInput
    _max?: DepartmentPostMaxOrderByAggregateInput
    _min?: DepartmentPostMinOrderByAggregateInput
    _sum?: DepartmentPostSumOrderByAggregateInput
  }

  export type DepartmentPostScalarWhereWithAggregatesInput = {
    AND?: DepartmentPostScalarWhereWithAggregatesInput | DepartmentPostScalarWhereWithAggregatesInput[]
    OR?: DepartmentPostScalarWhereWithAggregatesInput[]
    NOT?: DepartmentPostScalarWhereWithAggregatesInput | DepartmentPostScalarWhereWithAggregatesInput[]
    departmentId?: StringWithAggregatesFilter<"DepartmentPost"> | string
    departmentName?: StringWithAggregatesFilter<"DepartmentPost"> | string
    quotaCount?: IntWithAggregatesFilter<"DepartmentPost"> | number
  }

  export type ResultPublicationWhereInput = {
    AND?: ResultPublicationWhereInput | ResultPublicationWhereInput[]
    OR?: ResultPublicationWhereInput[]
    NOT?: ResultPublicationWhereInput | ResultPublicationWhereInput[]
    id?: IntFilter<"ResultPublication"> | number
    status?: EnumPublicationStatusFilter<"ResultPublication"> | $Enums.PublicationStatus
    preparedRevision?: IntFilter<"ResultPublication"> | number
    scheduledRevision?: IntFilter<"ResultPublication"> | number
    activeRevision?: IntFilter<"ResultPublication"> | number
    scheduledPublishedAt?: DateTimeNullableFilter<"ResultPublication"> | Date | string | null
    publishedAt?: DateTimeNullableFilter<"ResultPublication"> | Date | string | null
    completenessVerified?: BoolFilter<"ResultPublication"> | boolean
    updatedAt?: DateTimeFilter<"ResultPublication"> | Date | string
  }

  export type ResultPublicationOrderByWithRelationInput = {
    id?: SortOrder
    status?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
    scheduledPublishedAt?: SortOrderInput | SortOrder
    publishedAt?: SortOrderInput | SortOrder
    completenessVerified?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResultPublicationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ResultPublicationWhereInput | ResultPublicationWhereInput[]
    OR?: ResultPublicationWhereInput[]
    NOT?: ResultPublicationWhereInput | ResultPublicationWhereInput[]
    status?: EnumPublicationStatusFilter<"ResultPublication"> | $Enums.PublicationStatus
    preparedRevision?: IntFilter<"ResultPublication"> | number
    scheduledRevision?: IntFilter<"ResultPublication"> | number
    activeRevision?: IntFilter<"ResultPublication"> | number
    scheduledPublishedAt?: DateTimeNullableFilter<"ResultPublication"> | Date | string | null
    publishedAt?: DateTimeNullableFilter<"ResultPublication"> | Date | string | null
    completenessVerified?: BoolFilter<"ResultPublication"> | boolean
    updatedAt?: DateTimeFilter<"ResultPublication"> | Date | string
  }, "id">

  export type ResultPublicationOrderByWithAggregationInput = {
    id?: SortOrder
    status?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
    scheduledPublishedAt?: SortOrderInput | SortOrder
    publishedAt?: SortOrderInput | SortOrder
    completenessVerified?: SortOrder
    updatedAt?: SortOrder
    _count?: ResultPublicationCountOrderByAggregateInput
    _avg?: ResultPublicationAvgOrderByAggregateInput
    _max?: ResultPublicationMaxOrderByAggregateInput
    _min?: ResultPublicationMinOrderByAggregateInput
    _sum?: ResultPublicationSumOrderByAggregateInput
  }

  export type ResultPublicationScalarWhereWithAggregatesInput = {
    AND?: ResultPublicationScalarWhereWithAggregatesInput | ResultPublicationScalarWhereWithAggregatesInput[]
    OR?: ResultPublicationScalarWhereWithAggregatesInput[]
    NOT?: ResultPublicationScalarWhereWithAggregatesInput | ResultPublicationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ResultPublication"> | number
    status?: EnumPublicationStatusWithAggregatesFilter<"ResultPublication"> | $Enums.PublicationStatus
    preparedRevision?: IntWithAggregatesFilter<"ResultPublication"> | number
    scheduledRevision?: IntWithAggregatesFilter<"ResultPublication"> | number
    activeRevision?: IntWithAggregatesFilter<"ResultPublication"> | number
    scheduledPublishedAt?: DateTimeNullableWithAggregatesFilter<"ResultPublication"> | Date | string | null
    publishedAt?: DateTimeNullableWithAggregatesFilter<"ResultPublication"> | Date | string | null
    completenessVerified?: BoolWithAggregatesFilter<"ResultPublication"> | boolean
    updatedAt?: DateTimeWithAggregatesFilter<"ResultPublication"> | Date | string
  }

  export type ResultRevisionWhereInput = {
    AND?: ResultRevisionWhereInput | ResultRevisionWhereInput[]
    OR?: ResultRevisionWhereInput[]
    NOT?: ResultRevisionWhereInput | ResultRevisionWhereInput[]
    revisionNumber?: IntFilter<"ResultRevision"> | number
    answerKeyVersionMap?: JsonFilter<"ResultRevision">
    normalisationVerId?: UuidFilter<"ResultRevision"> | string
    reasonCode?: StringFilter<"ResultRevision"> | string
    explanation?: StringFilter<"ResultRevision"> | string
    meritChecksum?: StringFilter<"ResultRevision"> | string
    publishedAt?: DateTimeNullableFilter<"ResultRevision"> | Date | string | null
    createdAt?: DateTimeFilter<"ResultRevision"> | Date | string
  }

  export type ResultRevisionOrderByWithRelationInput = {
    revisionNumber?: SortOrder
    answerKeyVersionMap?: SortOrder
    normalisationVerId?: SortOrder
    reasonCode?: SortOrder
    explanation?: SortOrder
    meritChecksum?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type ResultRevisionWhereUniqueInput = Prisma.AtLeast<{
    revisionNumber?: number
    AND?: ResultRevisionWhereInput | ResultRevisionWhereInput[]
    OR?: ResultRevisionWhereInput[]
    NOT?: ResultRevisionWhereInput | ResultRevisionWhereInput[]
    answerKeyVersionMap?: JsonFilter<"ResultRevision">
    normalisationVerId?: UuidFilter<"ResultRevision"> | string
    reasonCode?: StringFilter<"ResultRevision"> | string
    explanation?: StringFilter<"ResultRevision"> | string
    meritChecksum?: StringFilter<"ResultRevision"> | string
    publishedAt?: DateTimeNullableFilter<"ResultRevision"> | Date | string | null
    createdAt?: DateTimeFilter<"ResultRevision"> | Date | string
  }, "revisionNumber">

  export type ResultRevisionOrderByWithAggregationInput = {
    revisionNumber?: SortOrder
    answerKeyVersionMap?: SortOrder
    normalisationVerId?: SortOrder
    reasonCode?: SortOrder
    explanation?: SortOrder
    meritChecksum?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ResultRevisionCountOrderByAggregateInput
    _avg?: ResultRevisionAvgOrderByAggregateInput
    _max?: ResultRevisionMaxOrderByAggregateInput
    _min?: ResultRevisionMinOrderByAggregateInput
    _sum?: ResultRevisionSumOrderByAggregateInput
  }

  export type ResultRevisionScalarWhereWithAggregatesInput = {
    AND?: ResultRevisionScalarWhereWithAggregatesInput | ResultRevisionScalarWhereWithAggregatesInput[]
    OR?: ResultRevisionScalarWhereWithAggregatesInput[]
    NOT?: ResultRevisionScalarWhereWithAggregatesInput | ResultRevisionScalarWhereWithAggregatesInput[]
    revisionNumber?: IntWithAggregatesFilter<"ResultRevision"> | number
    answerKeyVersionMap?: JsonWithAggregatesFilter<"ResultRevision">
    normalisationVerId?: UuidWithAggregatesFilter<"ResultRevision"> | string
    reasonCode?: StringWithAggregatesFilter<"ResultRevision"> | string
    explanation?: StringWithAggregatesFilter<"ResultRevision"> | string
    meritChecksum?: StringWithAggregatesFilter<"ResultRevision"> | string
    publishedAt?: DateTimeNullableWithAggregatesFilter<"ResultRevision"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ResultRevision"> | Date | string
  }

  export type MeritEntryWhereInput = {
    AND?: MeritEntryWhereInput | MeritEntryWhereInput[]
    OR?: MeritEntryWhereInput[]
    NOT?: MeritEntryWhereInput | MeritEntryWhereInput[]
    revisionNumber?: IntFilter<"MeritEntry"> | number
    applicantId?: UuidFilter<"MeritEntry"> | string
    fullName?: StringNullableFilter<"MeritEntry"> | string | null
    rank?: IntFilter<"MeritEntry"> | number
    normalisedScore?: DecimalFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFilter<"MeritEntry"> | number
    dob?: DateTimeFilter<"MeritEntry"> | Date | string
    selectedDeptId?: StringNullableFilter<"MeritEntry"> | string | null
    scoreLineageJson?: JsonFilter<"MeritEntry">
  }

  export type MeritEntryOrderByWithRelationInput = {
    revisionNumber?: SortOrder
    applicantId?: SortOrder
    fullName?: SortOrderInput | SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
    dob?: SortOrder
    selectedDeptId?: SortOrderInput | SortOrder
    scoreLineageJson?: SortOrder
  }

  export type MeritEntryWhereUniqueInput = Prisma.AtLeast<{
    revisionNumber_applicantId?: MeritEntryRevisionNumberApplicantIdCompoundUniqueInput
    AND?: MeritEntryWhereInput | MeritEntryWhereInput[]
    OR?: MeritEntryWhereInput[]
    NOT?: MeritEntryWhereInput | MeritEntryWhereInput[]
    revisionNumber?: IntFilter<"MeritEntry"> | number
    applicantId?: UuidFilter<"MeritEntry"> | string
    fullName?: StringNullableFilter<"MeritEntry"> | string | null
    rank?: IntFilter<"MeritEntry"> | number
    normalisedScore?: DecimalFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFilter<"MeritEntry"> | number
    dob?: DateTimeFilter<"MeritEntry"> | Date | string
    selectedDeptId?: StringNullableFilter<"MeritEntry"> | string | null
    scoreLineageJson?: JsonFilter<"MeritEntry">
  }, "revisionNumber_applicantId">

  export type MeritEntryOrderByWithAggregationInput = {
    revisionNumber?: SortOrder
    applicantId?: SortOrder
    fullName?: SortOrderInput | SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
    dob?: SortOrder
    selectedDeptId?: SortOrderInput | SortOrder
    scoreLineageJson?: SortOrder
    _count?: MeritEntryCountOrderByAggregateInput
    _avg?: MeritEntryAvgOrderByAggregateInput
    _max?: MeritEntryMaxOrderByAggregateInput
    _min?: MeritEntryMinOrderByAggregateInput
    _sum?: MeritEntrySumOrderByAggregateInput
  }

  export type MeritEntryScalarWhereWithAggregatesInput = {
    AND?: MeritEntryScalarWhereWithAggregatesInput | MeritEntryScalarWhereWithAggregatesInput[]
    OR?: MeritEntryScalarWhereWithAggregatesInput[]
    NOT?: MeritEntryScalarWhereWithAggregatesInput | MeritEntryScalarWhereWithAggregatesInput[]
    revisionNumber?: IntWithAggregatesFilter<"MeritEntry"> | number
    applicantId?: UuidWithAggregatesFilter<"MeritEntry"> | string
    fullName?: StringNullableWithAggregatesFilter<"MeritEntry"> | string | null
    rank?: IntWithAggregatesFilter<"MeritEntry"> | number
    normalisedScore?: DecimalWithAggregatesFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalWithAggregatesFilter<"MeritEntry"> | Decimal | DecimalJsLike | number | string
    wrongCount?: IntWithAggregatesFilter<"MeritEntry"> | number
    dob?: DateTimeWithAggregatesFilter<"MeritEntry"> | Date | string
    selectedDeptId?: StringNullableWithAggregatesFilter<"MeritEntry"> | string | null
    scoreLineageJson?: JsonWithAggregatesFilter<"MeritEntry">
  }

  export type DepartmentSelectionWhereInput = {
    AND?: DepartmentSelectionWhereInput | DepartmentSelectionWhereInput[]
    OR?: DepartmentSelectionWhereInput[]
    NOT?: DepartmentSelectionWhereInput | DepartmentSelectionWhereInput[]
    revisionNumber?: IntFilter<"DepartmentSelection"> | number
    departmentId?: StringFilter<"DepartmentSelection"> | string
    applicantId?: UuidFilter<"DepartmentSelection"> | string
    rank?: IntFilter<"DepartmentSelection"> | number
    status?: EnumSelectionStatusFilter<"DepartmentSelection"> | $Enums.SelectionStatus
  }

  export type DepartmentSelectionOrderByWithRelationInput = {
    revisionNumber?: SortOrder
    departmentId?: SortOrder
    applicantId?: SortOrder
    rank?: SortOrder
    status?: SortOrder
  }

  export type DepartmentSelectionWhereUniqueInput = Prisma.AtLeast<{
    revisionNumber_departmentId_applicantId?: DepartmentSelectionRevisionNumberDepartmentIdApplicantIdCompoundUniqueInput
    AND?: DepartmentSelectionWhereInput | DepartmentSelectionWhereInput[]
    OR?: DepartmentSelectionWhereInput[]
    NOT?: DepartmentSelectionWhereInput | DepartmentSelectionWhereInput[]
    revisionNumber?: IntFilter<"DepartmentSelection"> | number
    departmentId?: StringFilter<"DepartmentSelection"> | string
    applicantId?: UuidFilter<"DepartmentSelection"> | string
    rank?: IntFilter<"DepartmentSelection"> | number
    status?: EnumSelectionStatusFilter<"DepartmentSelection"> | $Enums.SelectionStatus
  }, "revisionNumber_departmentId_applicantId">

  export type DepartmentSelectionOrderByWithAggregationInput = {
    revisionNumber?: SortOrder
    departmentId?: SortOrder
    applicantId?: SortOrder
    rank?: SortOrder
    status?: SortOrder
    _count?: DepartmentSelectionCountOrderByAggregateInput
    _avg?: DepartmentSelectionAvgOrderByAggregateInput
    _max?: DepartmentSelectionMaxOrderByAggregateInput
    _min?: DepartmentSelectionMinOrderByAggregateInput
    _sum?: DepartmentSelectionSumOrderByAggregateInput
  }

  export type DepartmentSelectionScalarWhereWithAggregatesInput = {
    AND?: DepartmentSelectionScalarWhereWithAggregatesInput | DepartmentSelectionScalarWhereWithAggregatesInput[]
    OR?: DepartmentSelectionScalarWhereWithAggregatesInput[]
    NOT?: DepartmentSelectionScalarWhereWithAggregatesInput | DepartmentSelectionScalarWhereWithAggregatesInput[]
    revisionNumber?: IntWithAggregatesFilter<"DepartmentSelection"> | number
    departmentId?: StringWithAggregatesFilter<"DepartmentSelection"> | string
    applicantId?: UuidWithAggregatesFilter<"DepartmentSelection"> | string
    rank?: IntWithAggregatesFilter<"DepartmentSelection"> | number
    status?: EnumSelectionStatusWithAggregatesFilter<"DepartmentSelection"> | $Enums.SelectionStatus
  }

  export type EventArchiveWhereInput = {
    AND?: EventArchiveWhereInput | EventArchiveWhereInput[]
    OR?: EventArchiveWhereInput[]
    NOT?: EventArchiveWhereInput | EventArchiveWhereInput[]
    streamSeq?: BigIntFilter<"EventArchive"> | bigint | number
    streamId?: StringFilter<"EventArchive"> | string
    eventId?: UuidFilter<"EventArchive"> | string
    eventType?: StringFilter<"EventArchive"> | string
    schemaVersion?: IntFilter<"EventArchive"> | number
    aggregateType?: StringFilter<"EventArchive"> | string
    aggregateId?: StringFilter<"EventArchive"> | string
    aggregateSeq?: BigIntFilter<"EventArchive"> | bigint | number
    correlationId?: StringFilter<"EventArchive"> | string
    occurredAt?: DateTimeFilter<"EventArchive"> | Date | string
    payloadJson?: JsonFilter<"EventArchive">
    archivedAt?: DateTimeFilter<"EventArchive"> | Date | string
  }

  export type EventArchiveOrderByWithRelationInput = {
    streamSeq?: SortOrder
    streamId?: SortOrder
    eventId?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    occurredAt?: SortOrder
    payloadJson?: SortOrder
    archivedAt?: SortOrder
  }

  export type EventArchiveWhereUniqueInput = Prisma.AtLeast<{
    streamSeq?: bigint | number
    streamId?: string
    eventId?: string
    AND?: EventArchiveWhereInput | EventArchiveWhereInput[]
    OR?: EventArchiveWhereInput[]
    NOT?: EventArchiveWhereInput | EventArchiveWhereInput[]
    eventType?: StringFilter<"EventArchive"> | string
    schemaVersion?: IntFilter<"EventArchive"> | number
    aggregateType?: StringFilter<"EventArchive"> | string
    aggregateId?: StringFilter<"EventArchive"> | string
    aggregateSeq?: BigIntFilter<"EventArchive"> | bigint | number
    correlationId?: StringFilter<"EventArchive"> | string
    occurredAt?: DateTimeFilter<"EventArchive"> | Date | string
    payloadJson?: JsonFilter<"EventArchive">
    archivedAt?: DateTimeFilter<"EventArchive"> | Date | string
  }, "streamSeq" | "streamId" | "eventId">

  export type EventArchiveOrderByWithAggregationInput = {
    streamSeq?: SortOrder
    streamId?: SortOrder
    eventId?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    occurredAt?: SortOrder
    payloadJson?: SortOrder
    archivedAt?: SortOrder
    _count?: EventArchiveCountOrderByAggregateInput
    _avg?: EventArchiveAvgOrderByAggregateInput
    _max?: EventArchiveMaxOrderByAggregateInput
    _min?: EventArchiveMinOrderByAggregateInput
    _sum?: EventArchiveSumOrderByAggregateInput
  }

  export type EventArchiveScalarWhereWithAggregatesInput = {
    AND?: EventArchiveScalarWhereWithAggregatesInput | EventArchiveScalarWhereWithAggregatesInput[]
    OR?: EventArchiveScalarWhereWithAggregatesInput[]
    NOT?: EventArchiveScalarWhereWithAggregatesInput | EventArchiveScalarWhereWithAggregatesInput[]
    streamSeq?: BigIntWithAggregatesFilter<"EventArchive"> | bigint | number
    streamId?: StringWithAggregatesFilter<"EventArchive"> | string
    eventId?: UuidWithAggregatesFilter<"EventArchive"> | string
    eventType?: StringWithAggregatesFilter<"EventArchive"> | string
    schemaVersion?: IntWithAggregatesFilter<"EventArchive"> | number
    aggregateType?: StringWithAggregatesFilter<"EventArchive"> | string
    aggregateId?: StringWithAggregatesFilter<"EventArchive"> | string
    aggregateSeq?: BigIntWithAggregatesFilter<"EventArchive"> | bigint | number
    correlationId?: StringWithAggregatesFilter<"EventArchive"> | string
    occurredAt?: DateTimeWithAggregatesFilter<"EventArchive"> | Date | string
    payloadJson?: JsonWithAggregatesFilter<"EventArchive">
    archivedAt?: DateTimeWithAggregatesFilter<"EventArchive"> | Date | string
  }

  export type ReplayCheckpointWhereInput = {
    AND?: ReplayCheckpointWhereInput | ReplayCheckpointWhereInput[]
    OR?: ReplayCheckpointWhereInput[]
    NOT?: ReplayCheckpointWhereInput | ReplayCheckpointWhereInput[]
    projectorName?: StringFilter<"ReplayCheckpoint"> | string
    lastStreamId?: StringFilter<"ReplayCheckpoint"> | string
    lastStreamSeq?: BigIntFilter<"ReplayCheckpoint"> | bigint | number
    status?: StringFilter<"ReplayCheckpoint"> | string
    updatedAt?: DateTimeFilter<"ReplayCheckpoint"> | Date | string
  }

  export type ReplayCheckpointOrderByWithRelationInput = {
    projectorName?: SortOrder
    lastStreamId?: SortOrder
    lastStreamSeq?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReplayCheckpointWhereUniqueInput = Prisma.AtLeast<{
    projectorName?: string
    AND?: ReplayCheckpointWhereInput | ReplayCheckpointWhereInput[]
    OR?: ReplayCheckpointWhereInput[]
    NOT?: ReplayCheckpointWhereInput | ReplayCheckpointWhereInput[]
    lastStreamId?: StringFilter<"ReplayCheckpoint"> | string
    lastStreamSeq?: BigIntFilter<"ReplayCheckpoint"> | bigint | number
    status?: StringFilter<"ReplayCheckpoint"> | string
    updatedAt?: DateTimeFilter<"ReplayCheckpoint"> | Date | string
  }, "projectorName">

  export type ReplayCheckpointOrderByWithAggregationInput = {
    projectorName?: SortOrder
    lastStreamId?: SortOrder
    lastStreamSeq?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
    _count?: ReplayCheckpointCountOrderByAggregateInput
    _avg?: ReplayCheckpointAvgOrderByAggregateInput
    _max?: ReplayCheckpointMaxOrderByAggregateInput
    _min?: ReplayCheckpointMinOrderByAggregateInput
    _sum?: ReplayCheckpointSumOrderByAggregateInput
  }

  export type ReplayCheckpointScalarWhereWithAggregatesInput = {
    AND?: ReplayCheckpointScalarWhereWithAggregatesInput | ReplayCheckpointScalarWhereWithAggregatesInput[]
    OR?: ReplayCheckpointScalarWhereWithAggregatesInput[]
    NOT?: ReplayCheckpointScalarWhereWithAggregatesInput | ReplayCheckpointScalarWhereWithAggregatesInput[]
    projectorName?: StringWithAggregatesFilter<"ReplayCheckpoint"> | string
    lastStreamId?: StringWithAggregatesFilter<"ReplayCheckpoint"> | string
    lastStreamSeq?: BigIntWithAggregatesFilter<"ReplayCheckpoint"> | bigint | number
    status?: StringWithAggregatesFilter<"ReplayCheckpoint"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"ReplayCheckpoint"> | Date | string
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

  export type CandidateResultInputCreateInput = {
    applicantId: string
    fullName?: string | null
    dob: Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: number | null
    rawScore?: Decimal | DecimalJsLike | number | string | null
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    wrongCount?: number | null
    disposition?: string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type CandidateResultInputUncheckedCreateInput = {
    applicantId: string
    fullName?: string | null
    dob: Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: number | null
    rawScore?: Decimal | DecimalJsLike | number | string | null
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    wrongCount?: number | null
    disposition?: string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type CandidateResultInputUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: NullableIntFieldUpdateOperationsInput | number | null
    rawScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    wrongCount?: NullableIntFieldUpdateOperationsInput | number | null
    disposition?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateResultInputUncheckedUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: NullableIntFieldUpdateOperationsInput | number | null
    rawScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    wrongCount?: NullableIntFieldUpdateOperationsInput | number | null
    disposition?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateResultInputCreateManyInput = {
    applicantId: string
    fullName?: string | null
    dob: Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: number | null
    rawScore?: Decimal | DecimalJsLike | number | string | null
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    wrongCount?: number | null
    disposition?: string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type CandidateResultInputUpdateManyMutationInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: NullableIntFieldUpdateOperationsInput | number | null
    rawScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    wrongCount?: NullableIntFieldUpdateOperationsInput | number | null
    disposition?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateResultInputUncheckedUpdateManyInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    deptPreferences?: JsonNullValueInput | InputJsonValue
    shiftId?: NullableIntFieldUpdateOperationsInput | number | null
    rawScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    wrongCount?: NullableIntFieldUpdateOperationsInput | number | null
    disposition?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: NullableJsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentPostCreateInput = {
    departmentId: string
    departmentName: string
    quotaCount: number
  }

  export type DepartmentPostUncheckedCreateInput = {
    departmentId: string
    departmentName: string
    quotaCount: number
  }

  export type DepartmentPostUpdateInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    departmentName?: StringFieldUpdateOperationsInput | string
    quotaCount?: IntFieldUpdateOperationsInput | number
  }

  export type DepartmentPostUncheckedUpdateInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    departmentName?: StringFieldUpdateOperationsInput | string
    quotaCount?: IntFieldUpdateOperationsInput | number
  }

  export type DepartmentPostCreateManyInput = {
    departmentId: string
    departmentName: string
    quotaCount: number
  }

  export type DepartmentPostUpdateManyMutationInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    departmentName?: StringFieldUpdateOperationsInput | string
    quotaCount?: IntFieldUpdateOperationsInput | number
  }

  export type DepartmentPostUncheckedUpdateManyInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    departmentName?: StringFieldUpdateOperationsInput | string
    quotaCount?: IntFieldUpdateOperationsInput | number
  }

  export type ResultPublicationCreateInput = {
    id?: number
    status?: $Enums.PublicationStatus
    preparedRevision?: number
    scheduledRevision?: number
    activeRevision?: number
    scheduledPublishedAt?: Date | string | null
    publishedAt?: Date | string | null
    completenessVerified?: boolean
    updatedAt?: Date | string
  }

  export type ResultPublicationUncheckedCreateInput = {
    id?: number
    status?: $Enums.PublicationStatus
    preparedRevision?: number
    scheduledRevision?: number
    activeRevision?: number
    scheduledPublishedAt?: Date | string | null
    publishedAt?: Date | string | null
    completenessVerified?: boolean
    updatedAt?: Date | string
  }

  export type ResultPublicationUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    status?: EnumPublicationStatusFieldUpdateOperationsInput | $Enums.PublicationStatus
    preparedRevision?: IntFieldUpdateOperationsInput | number
    scheduledRevision?: IntFieldUpdateOperationsInput | number
    activeRevision?: IntFieldUpdateOperationsInput | number
    scheduledPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completenessVerified?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultPublicationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    status?: EnumPublicationStatusFieldUpdateOperationsInput | $Enums.PublicationStatus
    preparedRevision?: IntFieldUpdateOperationsInput | number
    scheduledRevision?: IntFieldUpdateOperationsInput | number
    activeRevision?: IntFieldUpdateOperationsInput | number
    scheduledPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completenessVerified?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultPublicationCreateManyInput = {
    id?: number
    status?: $Enums.PublicationStatus
    preparedRevision?: number
    scheduledRevision?: number
    activeRevision?: number
    scheduledPublishedAt?: Date | string | null
    publishedAt?: Date | string | null
    completenessVerified?: boolean
    updatedAt?: Date | string
  }

  export type ResultPublicationUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    status?: EnumPublicationStatusFieldUpdateOperationsInput | $Enums.PublicationStatus
    preparedRevision?: IntFieldUpdateOperationsInput | number
    scheduledRevision?: IntFieldUpdateOperationsInput | number
    activeRevision?: IntFieldUpdateOperationsInput | number
    scheduledPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completenessVerified?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultPublicationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    status?: EnumPublicationStatusFieldUpdateOperationsInput | $Enums.PublicationStatus
    preparedRevision?: IntFieldUpdateOperationsInput | number
    scheduledRevision?: IntFieldUpdateOperationsInput | number
    activeRevision?: IntFieldUpdateOperationsInput | number
    scheduledPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completenessVerified?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultRevisionCreateInput = {
    revisionNumber: number
    answerKeyVersionMap: JsonNullValueInput | InputJsonValue
    normalisationVerId: string
    reasonCode: string
    explanation: string
    meritChecksum: string
    publishedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ResultRevisionUncheckedCreateInput = {
    revisionNumber: number
    answerKeyVersionMap: JsonNullValueInput | InputJsonValue
    normalisationVerId: string
    reasonCode: string
    explanation: string
    meritChecksum: string
    publishedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ResultRevisionUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    answerKeyVersionMap?: JsonNullValueInput | InputJsonValue
    normalisationVerId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    meritChecksum?: StringFieldUpdateOperationsInput | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultRevisionUncheckedUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    answerKeyVersionMap?: JsonNullValueInput | InputJsonValue
    normalisationVerId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    meritChecksum?: StringFieldUpdateOperationsInput | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultRevisionCreateManyInput = {
    revisionNumber: number
    answerKeyVersionMap: JsonNullValueInput | InputJsonValue
    normalisationVerId: string
    reasonCode: string
    explanation: string
    meritChecksum: string
    publishedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ResultRevisionUpdateManyMutationInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    answerKeyVersionMap?: JsonNullValueInput | InputJsonValue
    normalisationVerId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    meritChecksum?: StringFieldUpdateOperationsInput | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultRevisionUncheckedUpdateManyInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    answerKeyVersionMap?: JsonNullValueInput | InputJsonValue
    normalisationVerId?: StringFieldUpdateOperationsInput | string
    reasonCode?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    meritChecksum?: StringFieldUpdateOperationsInput | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MeritEntryCreateInput = {
    revisionNumber: number
    applicantId: string
    fullName?: string | null
    rank: number
    normalisedScore: Decimal | DecimalJsLike | number | string
    rawScore: Decimal | DecimalJsLike | number | string
    wrongCount: number
    dob: Date | string
    selectedDeptId?: string | null
    scoreLineageJson: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryUncheckedCreateInput = {
    revisionNumber: number
    applicantId: string
    fullName?: string | null
    rank: number
    normalisedScore: Decimal | DecimalJsLike | number | string
    rawScore: Decimal | DecimalJsLike | number | string
    wrongCount: number
    dob: Date | string
    selectedDeptId?: string | null
    scoreLineageJson: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    rank?: IntFieldUpdateOperationsInput | number
    normalisedScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFieldUpdateOperationsInput | number
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    selectedDeptId?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryUncheckedUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    rank?: IntFieldUpdateOperationsInput | number
    normalisedScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFieldUpdateOperationsInput | number
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    selectedDeptId?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryCreateManyInput = {
    revisionNumber: number
    applicantId: string
    fullName?: string | null
    rank: number
    normalisedScore: Decimal | DecimalJsLike | number | string
    rawScore: Decimal | DecimalJsLike | number | string
    wrongCount: number
    dob: Date | string
    selectedDeptId?: string | null
    scoreLineageJson: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryUpdateManyMutationInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    rank?: IntFieldUpdateOperationsInput | number
    normalisedScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFieldUpdateOperationsInput | number
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    selectedDeptId?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: JsonNullValueInput | InputJsonValue
  }

  export type MeritEntryUncheckedUpdateManyInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    applicantId?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    rank?: IntFieldUpdateOperationsInput | number
    normalisedScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    wrongCount?: IntFieldUpdateOperationsInput | number
    dob?: DateTimeFieldUpdateOperationsInput | Date | string
    selectedDeptId?: NullableStringFieldUpdateOperationsInput | string | null
    scoreLineageJson?: JsonNullValueInput | InputJsonValue
  }

  export type DepartmentSelectionCreateInput = {
    revisionNumber: number
    departmentId: string
    applicantId: string
    rank: number
    status?: $Enums.SelectionStatus
  }

  export type DepartmentSelectionUncheckedCreateInput = {
    revisionNumber: number
    departmentId: string
    applicantId: string
    rank: number
    status?: $Enums.SelectionStatus
  }

  export type DepartmentSelectionUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    departmentId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    rank?: IntFieldUpdateOperationsInput | number
    status?: EnumSelectionStatusFieldUpdateOperationsInput | $Enums.SelectionStatus
  }

  export type DepartmentSelectionUncheckedUpdateInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    departmentId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    rank?: IntFieldUpdateOperationsInput | number
    status?: EnumSelectionStatusFieldUpdateOperationsInput | $Enums.SelectionStatus
  }

  export type DepartmentSelectionCreateManyInput = {
    revisionNumber: number
    departmentId: string
    applicantId: string
    rank: number
    status?: $Enums.SelectionStatus
  }

  export type DepartmentSelectionUpdateManyMutationInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    departmentId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    rank?: IntFieldUpdateOperationsInput | number
    status?: EnumSelectionStatusFieldUpdateOperationsInput | $Enums.SelectionStatus
  }

  export type DepartmentSelectionUncheckedUpdateManyInput = {
    revisionNumber?: IntFieldUpdateOperationsInput | number
    departmentId?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    rank?: IntFieldUpdateOperationsInput | number
    status?: EnumSelectionStatusFieldUpdateOperationsInput | $Enums.SelectionStatus
  }

  export type EventArchiveCreateInput = {
    streamSeq?: bigint | number
    streamId: string
    eventId: string
    eventType: string
    schemaVersion: number
    aggregateType: string
    aggregateId: string
    aggregateSeq: bigint | number
    correlationId: string
    occurredAt: Date | string
    payloadJson: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
  }

  export type EventArchiveUncheckedCreateInput = {
    streamSeq?: bigint | number
    streamId: string
    eventId: string
    eventType: string
    schemaVersion: number
    aggregateType: string
    aggregateId: string
    aggregateSeq: bigint | number
    correlationId: string
    occurredAt: Date | string
    payloadJson: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
  }

  export type EventArchiveUpdateInput = {
    streamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    streamId?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventArchiveUncheckedUpdateInput = {
    streamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    streamId?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventArchiveCreateManyInput = {
    streamSeq?: bigint | number
    streamId: string
    eventId: string
    eventType: string
    schemaVersion: number
    aggregateType: string
    aggregateId: string
    aggregateSeq: bigint | number
    correlationId: string
    occurredAt: Date | string
    payloadJson: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
  }

  export type EventArchiveUpdateManyMutationInput = {
    streamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    streamId?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventArchiveUncheckedUpdateManyInput = {
    streamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    streamId?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    schemaVersion?: IntFieldUpdateOperationsInput | number
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    aggregateSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    correlationId?: StringFieldUpdateOperationsInput | string
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReplayCheckpointCreateInput = {
    projectorName: string
    lastStreamId: string
    lastStreamSeq?: bigint | number
    status?: string
    updatedAt?: Date | string
  }

  export type ReplayCheckpointUncheckedCreateInput = {
    projectorName: string
    lastStreamId: string
    lastStreamSeq?: bigint | number
    status?: string
    updatedAt?: Date | string
  }

  export type ReplayCheckpointUpdateInput = {
    projectorName?: StringFieldUpdateOperationsInput | string
    lastStreamId?: StringFieldUpdateOperationsInput | string
    lastStreamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReplayCheckpointUncheckedUpdateInput = {
    projectorName?: StringFieldUpdateOperationsInput | string
    lastStreamId?: StringFieldUpdateOperationsInput | string
    lastStreamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReplayCheckpointCreateManyInput = {
    projectorName: string
    lastStreamId: string
    lastStreamSeq?: bigint | number
    status?: string
    updatedAt?: Date | string
  }

  export type ReplayCheckpointUpdateManyMutationInput = {
    projectorName?: StringFieldUpdateOperationsInput | string
    lastStreamId?: StringFieldUpdateOperationsInput | string
    lastStreamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReplayCheckpointUncheckedUpdateManyInput = {
    projectorName?: StringFieldUpdateOperationsInput | string
    lastStreamId?: StringFieldUpdateOperationsInput | string
    lastStreamSeq?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: StringFieldUpdateOperationsInput | string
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

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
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

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CandidateResultInputCountOrderByAggregateInput = {
    applicantId?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    deptPreferences?: SortOrder
    shiftId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    wrongCount?: SortOrder
    disposition?: SortOrder
    scoreLineageJson?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateResultInputAvgOrderByAggregateInput = {
    shiftId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    wrongCount?: SortOrder
  }

  export type CandidateResultInputMaxOrderByAggregateInput = {
    applicantId?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    shiftId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    wrongCount?: SortOrder
    disposition?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateResultInputMinOrderByAggregateInput = {
    applicantId?: SortOrder
    fullName?: SortOrder
    dob?: SortOrder
    shiftId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    wrongCount?: SortOrder
    disposition?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateResultInputSumOrderByAggregateInput = {
    shiftId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    wrongCount?: SortOrder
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

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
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

  export type DepartmentPostCountOrderByAggregateInput = {
    departmentId?: SortOrder
    departmentName?: SortOrder
    quotaCount?: SortOrder
  }

  export type DepartmentPostAvgOrderByAggregateInput = {
    quotaCount?: SortOrder
  }

  export type DepartmentPostMaxOrderByAggregateInput = {
    departmentId?: SortOrder
    departmentName?: SortOrder
    quotaCount?: SortOrder
  }

  export type DepartmentPostMinOrderByAggregateInput = {
    departmentId?: SortOrder
    departmentName?: SortOrder
    quotaCount?: SortOrder
  }

  export type DepartmentPostSumOrderByAggregateInput = {
    quotaCount?: SortOrder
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

  export type EnumPublicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PublicationStatus | EnumPublicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPublicationStatusFilter<$PrismaModel> | $Enums.PublicationStatus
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ResultPublicationCountOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
    scheduledPublishedAt?: SortOrder
    publishedAt?: SortOrder
    completenessVerified?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResultPublicationAvgOrderByAggregateInput = {
    id?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
  }

  export type ResultPublicationMaxOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
    scheduledPublishedAt?: SortOrder
    publishedAt?: SortOrder
    completenessVerified?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResultPublicationMinOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
    scheduledPublishedAt?: SortOrder
    publishedAt?: SortOrder
    completenessVerified?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResultPublicationSumOrderByAggregateInput = {
    id?: SortOrder
    preparedRevision?: SortOrder
    scheduledRevision?: SortOrder
    activeRevision?: SortOrder
  }

  export type EnumPublicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PublicationStatus | EnumPublicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPublicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.PublicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPublicationStatusFilter<$PrismaModel>
    _max?: NestedEnumPublicationStatusFilter<$PrismaModel>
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ResultRevisionCountOrderByAggregateInput = {
    revisionNumber?: SortOrder
    answerKeyVersionMap?: SortOrder
    normalisationVerId?: SortOrder
    reasonCode?: SortOrder
    explanation?: SortOrder
    meritChecksum?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ResultRevisionAvgOrderByAggregateInput = {
    revisionNumber?: SortOrder
  }

  export type ResultRevisionMaxOrderByAggregateInput = {
    revisionNumber?: SortOrder
    normalisationVerId?: SortOrder
    reasonCode?: SortOrder
    explanation?: SortOrder
    meritChecksum?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ResultRevisionMinOrderByAggregateInput = {
    revisionNumber?: SortOrder
    normalisationVerId?: SortOrder
    reasonCode?: SortOrder
    explanation?: SortOrder
    meritChecksum?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ResultRevisionSumOrderByAggregateInput = {
    revisionNumber?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type MeritEntryRevisionNumberApplicantIdCompoundUniqueInput = {
    revisionNumber: number
    applicantId: string
  }

  export type MeritEntryCountOrderByAggregateInput = {
    revisionNumber?: SortOrder
    applicantId?: SortOrder
    fullName?: SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
    dob?: SortOrder
    selectedDeptId?: SortOrder
    scoreLineageJson?: SortOrder
  }

  export type MeritEntryAvgOrderByAggregateInput = {
    revisionNumber?: SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
  }

  export type MeritEntryMaxOrderByAggregateInput = {
    revisionNumber?: SortOrder
    applicantId?: SortOrder
    fullName?: SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
    dob?: SortOrder
    selectedDeptId?: SortOrder
  }

  export type MeritEntryMinOrderByAggregateInput = {
    revisionNumber?: SortOrder
    applicantId?: SortOrder
    fullName?: SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
    dob?: SortOrder
    selectedDeptId?: SortOrder
  }

  export type MeritEntrySumOrderByAggregateInput = {
    revisionNumber?: SortOrder
    rank?: SortOrder
    normalisedScore?: SortOrder
    rawScore?: SortOrder
    wrongCount?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumSelectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SelectionStatus | EnumSelectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSelectionStatusFilter<$PrismaModel> | $Enums.SelectionStatus
  }

  export type DepartmentSelectionRevisionNumberDepartmentIdApplicantIdCompoundUniqueInput = {
    revisionNumber: number
    departmentId: string
    applicantId: string
  }

  export type DepartmentSelectionCountOrderByAggregateInput = {
    revisionNumber?: SortOrder
    departmentId?: SortOrder
    applicantId?: SortOrder
    rank?: SortOrder
    status?: SortOrder
  }

  export type DepartmentSelectionAvgOrderByAggregateInput = {
    revisionNumber?: SortOrder
    rank?: SortOrder
  }

  export type DepartmentSelectionMaxOrderByAggregateInput = {
    revisionNumber?: SortOrder
    departmentId?: SortOrder
    applicantId?: SortOrder
    rank?: SortOrder
    status?: SortOrder
  }

  export type DepartmentSelectionMinOrderByAggregateInput = {
    revisionNumber?: SortOrder
    departmentId?: SortOrder
    applicantId?: SortOrder
    rank?: SortOrder
    status?: SortOrder
  }

  export type DepartmentSelectionSumOrderByAggregateInput = {
    revisionNumber?: SortOrder
    rank?: SortOrder
  }

  export type EnumSelectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SelectionStatus | EnumSelectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSelectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SelectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSelectionStatusFilter<$PrismaModel>
    _max?: NestedEnumSelectionStatusFilter<$PrismaModel>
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

  export type EventArchiveCountOrderByAggregateInput = {
    streamSeq?: SortOrder
    streamId?: SortOrder
    eventId?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    occurredAt?: SortOrder
    payloadJson?: SortOrder
    archivedAt?: SortOrder
  }

  export type EventArchiveAvgOrderByAggregateInput = {
    streamSeq?: SortOrder
    schemaVersion?: SortOrder
    aggregateSeq?: SortOrder
  }

  export type EventArchiveMaxOrderByAggregateInput = {
    streamSeq?: SortOrder
    streamId?: SortOrder
    eventId?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    occurredAt?: SortOrder
    archivedAt?: SortOrder
  }

  export type EventArchiveMinOrderByAggregateInput = {
    streamSeq?: SortOrder
    streamId?: SortOrder
    eventId?: SortOrder
    eventType?: SortOrder
    schemaVersion?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    aggregateSeq?: SortOrder
    correlationId?: SortOrder
    occurredAt?: SortOrder
    archivedAt?: SortOrder
  }

  export type EventArchiveSumOrderByAggregateInput = {
    streamSeq?: SortOrder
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

  export type ReplayCheckpointCountOrderByAggregateInput = {
    projectorName?: SortOrder
    lastStreamId?: SortOrder
    lastStreamSeq?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReplayCheckpointAvgOrderByAggregateInput = {
    lastStreamSeq?: SortOrder
  }

  export type ReplayCheckpointMaxOrderByAggregateInput = {
    projectorName?: SortOrder
    lastStreamId?: SortOrder
    lastStreamSeq?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReplayCheckpointMinOrderByAggregateInput = {
    projectorName?: SortOrder
    lastStreamId?: SortOrder
    lastStreamSeq?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReplayCheckpointSumOrderByAggregateInput = {
    lastStreamSeq?: SortOrder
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

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumPublicationStatusFieldUpdateOperationsInput = {
    set?: $Enums.PublicationStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumSelectionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SelectionStatus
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

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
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

  export type NestedEnumPublicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PublicationStatus | EnumPublicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPublicationStatusFilter<$PrismaModel> | $Enums.PublicationStatus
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumPublicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PublicationStatus | EnumPublicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PublicationStatus[] | ListEnumPublicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPublicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.PublicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPublicationStatusFilter<$PrismaModel>
    _max?: NestedEnumPublicationStatusFilter<$PrismaModel>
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumSelectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SelectionStatus | EnumSelectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSelectionStatusFilter<$PrismaModel> | $Enums.SelectionStatus
  }

  export type NestedEnumSelectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SelectionStatus | EnumSelectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SelectionStatus[] | ListEnumSelectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSelectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SelectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSelectionStatusFilter<$PrismaModel>
    _max?: NestedEnumSelectionStatusFilter<$PrismaModel>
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