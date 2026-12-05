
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
 * Model UploadSession
 * 
 */
export type UploadSession = $Result.DefaultSelection<Prisma.$UploadSessionPayload>
/**
 * Model AnswerSheet
 * 
 */
export type AnswerSheet = $Result.DefaultSelection<Prisma.$AnswerSheetPayload>
/**
 * Model ManualReviewTask
 * 
 */
export type ManualReviewTask = $Result.DefaultSelection<Prisma.$ManualReviewTaskPayload>
/**
 * Model CorruptSheetQuarantine
 * 
 */
export type CorruptSheetQuarantine = $Result.DefaultSelection<Prisma.$CorruptSheetQuarantinePayload>
/**
 * Model AttendanceRecord
 * 
 */
export type AttendanceRecord = $Result.DefaultSelection<Prisma.$AttendanceRecordPayload>
/**
 * Model AnswerKeyVersion
 * 
 */
export type AnswerKeyVersion = $Result.DefaultSelection<Prisma.$AnswerKeyVersionPayload>
/**
 * Model Objection
 * 
 */
export type Objection = $Result.DefaultSelection<Prisma.$ObjectionPayload>
/**
 * Model NormalisationVersion
 * 
 */
export type NormalisationVersion = $Result.DefaultSelection<Prisma.$NormalisationVersionPayload>
/**
 * Model SheetEvaluation
 * 
 */
export type SheetEvaluation = $Result.DefaultSelection<Prisma.$SheetEvaluationPayload>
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
  export const UploadSessionStatus: {
  UPLOADING: 'UPLOADING',
  COMPLETED: 'COMPLETED',
  DUPLICATE_IGNORED: 'DUPLICATE_IGNORED'
};

export type UploadSessionStatus = (typeof UploadSessionStatus)[keyof typeof UploadSessionStatus]


export const SheetIngestStatus: {
  RECEIVED: 'RECEIVED',
  OMR_PARSED: 'OMR_PARSED',
  MANUAL_REVIEW_PENDING: 'MANUAL_REVIEW_PENDING',
  CORRUPT_DLQ: 'CORRUPT_DLQ',
  UNRESOLVED_ATTENDANCE_CONFLICT: 'UNRESOLVED_ATTENDANCE_CONFLICT',
  SCORED_FINAL: 'SCORED_FINAL',
  FLAGGED_ABSENT: 'FLAGGED_ABSENT',
  REJECTED_UNRECOVERABLE: 'REJECTED_UNRECOVERABLE',
  CONFIRMED_MISSING_NO_SHEET: 'CONFIRMED_MISSING_NO_SHEET'
};

export type SheetIngestStatus = (typeof SheetIngestStatus)[keyof typeof SheetIngestStatus]


export const ReviewDisposition: {
  PENDING: 'PENDING',
  TRANSCRIBED: 'TRANSCRIBED',
  UNRECOVERABLE: 'UNRECOVERABLE'
};

export type ReviewDisposition = (typeof ReviewDisposition)[keyof typeof ReviewDisposition]


export const AttendanceStatus: {
  PRESENT: 'PRESENT',
  ABSENT: 'ABSENT'
};

export type AttendanceStatus = (typeof AttendanceStatus)[keyof typeof AttendanceStatus]


export const AnswerKeyStage: {
  PROVISIONAL: 'PROVISIONAL',
  REVISED: 'REVISED',
  FINAL: 'FINAL'
};

export type AnswerKeyStage = (typeof AnswerKeyStage)[keyof typeof AnswerKeyStage]


export const ObjectionResolution: {
  PENDING: 'PENDING',
  UPHELD: 'UPHELD',
  REJECTED: 'REJECTED'
};

export type ObjectionResolution = (typeof ObjectionResolution)[keyof typeof ObjectionResolution]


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

export type UploadSessionStatus = $Enums.UploadSessionStatus

export const UploadSessionStatus: typeof $Enums.UploadSessionStatus

export type SheetIngestStatus = $Enums.SheetIngestStatus

export const SheetIngestStatus: typeof $Enums.SheetIngestStatus

export type ReviewDisposition = $Enums.ReviewDisposition

export const ReviewDisposition: typeof $Enums.ReviewDisposition

export type AttendanceStatus = $Enums.AttendanceStatus

export const AttendanceStatus: typeof $Enums.AttendanceStatus

export type AnswerKeyStage = $Enums.AnswerKeyStage

export const AnswerKeyStage: typeof $Enums.AnswerKeyStage

export type ObjectionResolution = $Enums.ObjectionResolution

export const ObjectionResolution: typeof $Enums.ObjectionResolution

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
 * // Fetch zero or more UploadSessions
 * const uploadSessions = await prisma.uploadSession.findMany()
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
   * // Fetch zero or more UploadSessions
   * const uploadSessions = await prisma.uploadSession.findMany()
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
   * `prisma.uploadSession`: Exposes CRUD operations for the **UploadSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UploadSessions
    * const uploadSessions = await prisma.uploadSession.findMany()
    * ```
    */
  get uploadSession(): Prisma.UploadSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.answerSheet`: Exposes CRUD operations for the **AnswerSheet** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnswerSheets
    * const answerSheets = await prisma.answerSheet.findMany()
    * ```
    */
  get answerSheet(): Prisma.AnswerSheetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.manualReviewTask`: Exposes CRUD operations for the **ManualReviewTask** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ManualReviewTasks
    * const manualReviewTasks = await prisma.manualReviewTask.findMany()
    * ```
    */
  get manualReviewTask(): Prisma.ManualReviewTaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.corruptSheetQuarantine`: Exposes CRUD operations for the **CorruptSheetQuarantine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CorruptSheetQuarantines
    * const corruptSheetQuarantines = await prisma.corruptSheetQuarantine.findMany()
    * ```
    */
  get corruptSheetQuarantine(): Prisma.CorruptSheetQuarantineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.attendanceRecord`: Exposes CRUD operations for the **AttendanceRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AttendanceRecords
    * const attendanceRecords = await prisma.attendanceRecord.findMany()
    * ```
    */
  get attendanceRecord(): Prisma.AttendanceRecordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.answerKeyVersion`: Exposes CRUD operations for the **AnswerKeyVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnswerKeyVersions
    * const answerKeyVersions = await prisma.answerKeyVersion.findMany()
    * ```
    */
  get answerKeyVersion(): Prisma.AnswerKeyVersionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.objection`: Exposes CRUD operations for the **Objection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Objections
    * const objections = await prisma.objection.findMany()
    * ```
    */
  get objection(): Prisma.ObjectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.normalisationVersion`: Exposes CRUD operations for the **NormalisationVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NormalisationVersions
    * const normalisationVersions = await prisma.normalisationVersion.findMany()
    * ```
    */
  get normalisationVersion(): Prisma.NormalisationVersionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sheetEvaluation`: Exposes CRUD operations for the **SheetEvaluation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SheetEvaluations
    * const sheetEvaluations = await prisma.sheetEvaluation.findMany()
    * ```
    */
  get sheetEvaluation(): Prisma.SheetEvaluationDelegate<ExtArgs, ClientOptions>;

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
    UploadSession: 'UploadSession',
    AnswerSheet: 'AnswerSheet',
    ManualReviewTask: 'ManualReviewTask',
    CorruptSheetQuarantine: 'CorruptSheetQuarantine',
    AttendanceRecord: 'AttendanceRecord',
    AnswerKeyVersion: 'AnswerKeyVersion',
    Objection: 'Objection',
    NormalisationVersion: 'NormalisationVersion',
    SheetEvaluation: 'SheetEvaluation',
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
      modelProps: "uploadSession" | "answerSheet" | "manualReviewTask" | "corruptSheetQuarantine" | "attendanceRecord" | "answerKeyVersion" | "objection" | "normalisationVersion" | "sheetEvaluation" | "outboxEvent" | "processedEvent" | "jobDispatch"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      UploadSession: {
        payload: Prisma.$UploadSessionPayload<ExtArgs>
        fields: Prisma.UploadSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UploadSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UploadSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          findFirst: {
            args: Prisma.UploadSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UploadSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          findMany: {
            args: Prisma.UploadSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>[]
          }
          create: {
            args: Prisma.UploadSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          createMany: {
            args: Prisma.UploadSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UploadSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>[]
          }
          delete: {
            args: Prisma.UploadSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          update: {
            args: Prisma.UploadSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          deleteMany: {
            args: Prisma.UploadSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UploadSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UploadSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>[]
          }
          upsert: {
            args: Prisma.UploadSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UploadSessionPayload>
          }
          aggregate: {
            args: Prisma.UploadSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUploadSession>
          }
          groupBy: {
            args: Prisma.UploadSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<UploadSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.UploadSessionCountArgs<ExtArgs>
            result: $Utils.Optional<UploadSessionCountAggregateOutputType> | number
          }
        }
      }
      AnswerSheet: {
        payload: Prisma.$AnswerSheetPayload<ExtArgs>
        fields: Prisma.AnswerSheetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnswerSheetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnswerSheetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          findFirst: {
            args: Prisma.AnswerSheetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnswerSheetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          findMany: {
            args: Prisma.AnswerSheetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          create: {
            args: Prisma.AnswerSheetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          createMany: {
            args: Prisma.AnswerSheetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnswerSheetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          delete: {
            args: Prisma.AnswerSheetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          update: {
            args: Prisma.AnswerSheetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          deleteMany: {
            args: Prisma.AnswerSheetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnswerSheetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnswerSheetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          upsert: {
            args: Prisma.AnswerSheetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          aggregate: {
            args: Prisma.AnswerSheetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnswerSheet>
          }
          groupBy: {
            args: Prisma.AnswerSheetGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnswerSheetGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnswerSheetCountArgs<ExtArgs>
            result: $Utils.Optional<AnswerSheetCountAggregateOutputType> | number
          }
        }
      }
      ManualReviewTask: {
        payload: Prisma.$ManualReviewTaskPayload<ExtArgs>
        fields: Prisma.ManualReviewTaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ManualReviewTaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ManualReviewTaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          findFirst: {
            args: Prisma.ManualReviewTaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ManualReviewTaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          findMany: {
            args: Prisma.ManualReviewTaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>[]
          }
          create: {
            args: Prisma.ManualReviewTaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          createMany: {
            args: Prisma.ManualReviewTaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ManualReviewTaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>[]
          }
          delete: {
            args: Prisma.ManualReviewTaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          update: {
            args: Prisma.ManualReviewTaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          deleteMany: {
            args: Prisma.ManualReviewTaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ManualReviewTaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ManualReviewTaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>[]
          }
          upsert: {
            args: Prisma.ManualReviewTaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManualReviewTaskPayload>
          }
          aggregate: {
            args: Prisma.ManualReviewTaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateManualReviewTask>
          }
          groupBy: {
            args: Prisma.ManualReviewTaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<ManualReviewTaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.ManualReviewTaskCountArgs<ExtArgs>
            result: $Utils.Optional<ManualReviewTaskCountAggregateOutputType> | number
          }
        }
      }
      CorruptSheetQuarantine: {
        payload: Prisma.$CorruptSheetQuarantinePayload<ExtArgs>
        fields: Prisma.CorruptSheetQuarantineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CorruptSheetQuarantineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CorruptSheetQuarantineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          findFirst: {
            args: Prisma.CorruptSheetQuarantineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CorruptSheetQuarantineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          findMany: {
            args: Prisma.CorruptSheetQuarantineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>[]
          }
          create: {
            args: Prisma.CorruptSheetQuarantineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          createMany: {
            args: Prisma.CorruptSheetQuarantineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CorruptSheetQuarantineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>[]
          }
          delete: {
            args: Prisma.CorruptSheetQuarantineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          update: {
            args: Prisma.CorruptSheetQuarantineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          deleteMany: {
            args: Prisma.CorruptSheetQuarantineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CorruptSheetQuarantineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CorruptSheetQuarantineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>[]
          }
          upsert: {
            args: Prisma.CorruptSheetQuarantineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CorruptSheetQuarantinePayload>
          }
          aggregate: {
            args: Prisma.CorruptSheetQuarantineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCorruptSheetQuarantine>
          }
          groupBy: {
            args: Prisma.CorruptSheetQuarantineGroupByArgs<ExtArgs>
            result: $Utils.Optional<CorruptSheetQuarantineGroupByOutputType>[]
          }
          count: {
            args: Prisma.CorruptSheetQuarantineCountArgs<ExtArgs>
            result: $Utils.Optional<CorruptSheetQuarantineCountAggregateOutputType> | number
          }
        }
      }
      AttendanceRecord: {
        payload: Prisma.$AttendanceRecordPayload<ExtArgs>
        fields: Prisma.AttendanceRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AttendanceRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AttendanceRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          findFirst: {
            args: Prisma.AttendanceRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AttendanceRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          findMany: {
            args: Prisma.AttendanceRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>[]
          }
          create: {
            args: Prisma.AttendanceRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          createMany: {
            args: Prisma.AttendanceRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AttendanceRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>[]
          }
          delete: {
            args: Prisma.AttendanceRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          update: {
            args: Prisma.AttendanceRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          deleteMany: {
            args: Prisma.AttendanceRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AttendanceRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AttendanceRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>[]
          }
          upsert: {
            args: Prisma.AttendanceRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendanceRecordPayload>
          }
          aggregate: {
            args: Prisma.AttendanceRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttendanceRecord>
          }
          groupBy: {
            args: Prisma.AttendanceRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<AttendanceRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.AttendanceRecordCountArgs<ExtArgs>
            result: $Utils.Optional<AttendanceRecordCountAggregateOutputType> | number
          }
        }
      }
      AnswerKeyVersion: {
        payload: Prisma.$AnswerKeyVersionPayload<ExtArgs>
        fields: Prisma.AnswerKeyVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnswerKeyVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnswerKeyVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          findFirst: {
            args: Prisma.AnswerKeyVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnswerKeyVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          findMany: {
            args: Prisma.AnswerKeyVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>[]
          }
          create: {
            args: Prisma.AnswerKeyVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          createMany: {
            args: Prisma.AnswerKeyVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnswerKeyVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>[]
          }
          delete: {
            args: Prisma.AnswerKeyVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          update: {
            args: Prisma.AnswerKeyVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          deleteMany: {
            args: Prisma.AnswerKeyVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnswerKeyVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnswerKeyVersionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>[]
          }
          upsert: {
            args: Prisma.AnswerKeyVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerKeyVersionPayload>
          }
          aggregate: {
            args: Prisma.AnswerKeyVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnswerKeyVersion>
          }
          groupBy: {
            args: Prisma.AnswerKeyVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnswerKeyVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnswerKeyVersionCountArgs<ExtArgs>
            result: $Utils.Optional<AnswerKeyVersionCountAggregateOutputType> | number
          }
        }
      }
      Objection: {
        payload: Prisma.$ObjectionPayload<ExtArgs>
        fields: Prisma.ObjectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ObjectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ObjectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          findFirst: {
            args: Prisma.ObjectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ObjectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          findMany: {
            args: Prisma.ObjectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>[]
          }
          create: {
            args: Prisma.ObjectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          createMany: {
            args: Prisma.ObjectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ObjectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>[]
          }
          delete: {
            args: Prisma.ObjectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          update: {
            args: Prisma.ObjectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          deleteMany: {
            args: Prisma.ObjectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ObjectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ObjectionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>[]
          }
          upsert: {
            args: Prisma.ObjectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ObjectionPayload>
          }
          aggregate: {
            args: Prisma.ObjectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateObjection>
          }
          groupBy: {
            args: Prisma.ObjectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ObjectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ObjectionCountArgs<ExtArgs>
            result: $Utils.Optional<ObjectionCountAggregateOutputType> | number
          }
        }
      }
      NormalisationVersion: {
        payload: Prisma.$NormalisationVersionPayload<ExtArgs>
        fields: Prisma.NormalisationVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NormalisationVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NormalisationVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          findFirst: {
            args: Prisma.NormalisationVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NormalisationVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          findMany: {
            args: Prisma.NormalisationVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>[]
          }
          create: {
            args: Prisma.NormalisationVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          createMany: {
            args: Prisma.NormalisationVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NormalisationVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>[]
          }
          delete: {
            args: Prisma.NormalisationVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          update: {
            args: Prisma.NormalisationVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          deleteMany: {
            args: Prisma.NormalisationVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NormalisationVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NormalisationVersionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>[]
          }
          upsert: {
            args: Prisma.NormalisationVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormalisationVersionPayload>
          }
          aggregate: {
            args: Prisma.NormalisationVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNormalisationVersion>
          }
          groupBy: {
            args: Prisma.NormalisationVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<NormalisationVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.NormalisationVersionCountArgs<ExtArgs>
            result: $Utils.Optional<NormalisationVersionCountAggregateOutputType> | number
          }
        }
      }
      SheetEvaluation: {
        payload: Prisma.$SheetEvaluationPayload<ExtArgs>
        fields: Prisma.SheetEvaluationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SheetEvaluationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SheetEvaluationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          findFirst: {
            args: Prisma.SheetEvaluationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SheetEvaluationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          findMany: {
            args: Prisma.SheetEvaluationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>[]
          }
          create: {
            args: Prisma.SheetEvaluationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          createMany: {
            args: Prisma.SheetEvaluationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SheetEvaluationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>[]
          }
          delete: {
            args: Prisma.SheetEvaluationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          update: {
            args: Prisma.SheetEvaluationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          deleteMany: {
            args: Prisma.SheetEvaluationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SheetEvaluationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SheetEvaluationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>[]
          }
          upsert: {
            args: Prisma.SheetEvaluationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetEvaluationPayload>
          }
          aggregate: {
            args: Prisma.SheetEvaluationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSheetEvaluation>
          }
          groupBy: {
            args: Prisma.SheetEvaluationGroupByArgs<ExtArgs>
            result: $Utils.Optional<SheetEvaluationGroupByOutputType>[]
          }
          count: {
            args: Prisma.SheetEvaluationCountArgs<ExtArgs>
            result: $Utils.Optional<SheetEvaluationCountAggregateOutputType> | number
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
    uploadSession?: UploadSessionOmit
    answerSheet?: AnswerSheetOmit
    manualReviewTask?: ManualReviewTaskOmit
    corruptSheetQuarantine?: CorruptSheetQuarantineOmit
    attendanceRecord?: AttendanceRecordOmit
    answerKeyVersion?: AnswerKeyVersionOmit
    objection?: ObjectionOmit
    normalisationVersion?: NormalisationVersionOmit
    sheetEvaluation?: SheetEvaluationOmit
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
   * Count Type AnswerSheetCountOutputType
   */

  export type AnswerSheetCountOutputType = {
    evaluations: number
  }

  export type AnswerSheetCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | AnswerSheetCountOutputTypeCountEvaluationsArgs
  }

  // Custom InputTypes
  /**
   * AnswerSheetCountOutputType without action
   */
  export type AnswerSheetCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheetCountOutputType
     */
    select?: AnswerSheetCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnswerSheetCountOutputType without action
   */
  export type AnswerSheetCountOutputTypeCountEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetEvaluationWhereInput
  }


  /**
   * Count Type AnswerKeyVersionCountOutputType
   */

  export type AnswerKeyVersionCountOutputType = {
    evaluations: number
  }

  export type AnswerKeyVersionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | AnswerKeyVersionCountOutputTypeCountEvaluationsArgs
  }

  // Custom InputTypes
  /**
   * AnswerKeyVersionCountOutputType without action
   */
  export type AnswerKeyVersionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersionCountOutputType
     */
    select?: AnswerKeyVersionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnswerKeyVersionCountOutputType without action
   */
  export type AnswerKeyVersionCountOutputTypeCountEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetEvaluationWhereInput
  }


  /**
   * Count Type NormalisationVersionCountOutputType
   */

  export type NormalisationVersionCountOutputType = {
    evaluations: number
  }

  export type NormalisationVersionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | NormalisationVersionCountOutputTypeCountEvaluationsArgs
  }

  // Custom InputTypes
  /**
   * NormalisationVersionCountOutputType without action
   */
  export type NormalisationVersionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersionCountOutputType
     */
    select?: NormalisationVersionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NormalisationVersionCountOutputType without action
   */
  export type NormalisationVersionCountOutputTypeCountEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetEvaluationWhereInput
  }


  /**
   * Models
   */

  /**
   * Model UploadSession
   */

  export type AggregateUploadSession = {
    _count: UploadSessionCountAggregateOutputType | null
    _avg: UploadSessionAvgAggregateOutputType | null
    _sum: UploadSessionSumAggregateOutputType | null
    _min: UploadSessionMinAggregateOutputType | null
    _max: UploadSessionMaxAggregateOutputType | null
  }

  export type UploadSessionAvgAggregateOutputType = {
    totalChunks: number | null
  }

  export type UploadSessionSumAggregateOutputType = {
    totalChunks: number | null
  }

  export type UploadSessionMinAggregateOutputType = {
    id: string | null
    hubId: string | null
    batchChecksum: string | null
    totalChunks: number | null
    status: $Enums.UploadSessionStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UploadSessionMaxAggregateOutputType = {
    id: string | null
    hubId: string | null
    batchChecksum: string | null
    totalChunks: number | null
    status: $Enums.UploadSessionStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UploadSessionCountAggregateOutputType = {
    id: number
    hubId: number
    batchChecksum: number
    totalChunks: number
    receivedChunksJson: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UploadSessionAvgAggregateInputType = {
    totalChunks?: true
  }

  export type UploadSessionSumAggregateInputType = {
    totalChunks?: true
  }

  export type UploadSessionMinAggregateInputType = {
    id?: true
    hubId?: true
    batchChecksum?: true
    totalChunks?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UploadSessionMaxAggregateInputType = {
    id?: true
    hubId?: true
    batchChecksum?: true
    totalChunks?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UploadSessionCountAggregateInputType = {
    id?: true
    hubId?: true
    batchChecksum?: true
    totalChunks?: true
    receivedChunksJson?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UploadSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UploadSession to aggregate.
     */
    where?: UploadSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UploadSessions to fetch.
     */
    orderBy?: UploadSessionOrderByWithRelationInput | UploadSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UploadSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UploadSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UploadSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UploadSessions
    **/
    _count?: true | UploadSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UploadSessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UploadSessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UploadSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UploadSessionMaxAggregateInputType
  }

  export type GetUploadSessionAggregateType<T extends UploadSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateUploadSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUploadSession[P]>
      : GetScalarType<T[P], AggregateUploadSession[P]>
  }




  export type UploadSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UploadSessionWhereInput
    orderBy?: UploadSessionOrderByWithAggregationInput | UploadSessionOrderByWithAggregationInput[]
    by: UploadSessionScalarFieldEnum[] | UploadSessionScalarFieldEnum
    having?: UploadSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UploadSessionCountAggregateInputType | true
    _avg?: UploadSessionAvgAggregateInputType
    _sum?: UploadSessionSumAggregateInputType
    _min?: UploadSessionMinAggregateInputType
    _max?: UploadSessionMaxAggregateInputType
  }

  export type UploadSessionGroupByOutputType = {
    id: string
    hubId: string
    batchChecksum: string
    totalChunks: number
    receivedChunksJson: JsonValue
    status: $Enums.UploadSessionStatus
    createdAt: Date
    updatedAt: Date
    _count: UploadSessionCountAggregateOutputType | null
    _avg: UploadSessionAvgAggregateOutputType | null
    _sum: UploadSessionSumAggregateOutputType | null
    _min: UploadSessionMinAggregateOutputType | null
    _max: UploadSessionMaxAggregateOutputType | null
  }

  type GetUploadSessionGroupByPayload<T extends UploadSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UploadSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UploadSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UploadSessionGroupByOutputType[P]>
            : GetScalarType<T[P], UploadSessionGroupByOutputType[P]>
        }
      >
    >


  export type UploadSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchChecksum?: boolean
    totalChunks?: boolean
    receivedChunksJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["uploadSession"]>

  export type UploadSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchChecksum?: boolean
    totalChunks?: boolean
    receivedChunksJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["uploadSession"]>

  export type UploadSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchChecksum?: boolean
    totalChunks?: boolean
    receivedChunksJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["uploadSession"]>

  export type UploadSessionSelectScalar = {
    id?: boolean
    hubId?: boolean
    batchChecksum?: boolean
    totalChunks?: boolean
    receivedChunksJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UploadSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "hubId" | "batchChecksum" | "totalChunks" | "receivedChunksJson" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["uploadSession"]>

  export type $UploadSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UploadSession"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      hubId: string
      batchChecksum: string
      totalChunks: number
      receivedChunksJson: Prisma.JsonValue
      status: $Enums.UploadSessionStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["uploadSession"]>
    composites: {}
  }

  type UploadSessionGetPayload<S extends boolean | null | undefined | UploadSessionDefaultArgs> = $Result.GetResult<Prisma.$UploadSessionPayload, S>

  type UploadSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UploadSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UploadSessionCountAggregateInputType | true
    }

  export interface UploadSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UploadSession'], meta: { name: 'UploadSession' } }
    /**
     * Find zero or one UploadSession that matches the filter.
     * @param {UploadSessionFindUniqueArgs} args - Arguments to find a UploadSession
     * @example
     * // Get one UploadSession
     * const uploadSession = await prisma.uploadSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UploadSessionFindUniqueArgs>(args: SelectSubset<T, UploadSessionFindUniqueArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UploadSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UploadSessionFindUniqueOrThrowArgs} args - Arguments to find a UploadSession
     * @example
     * // Get one UploadSession
     * const uploadSession = await prisma.uploadSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UploadSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, UploadSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UploadSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionFindFirstArgs} args - Arguments to find a UploadSession
     * @example
     * // Get one UploadSession
     * const uploadSession = await prisma.uploadSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UploadSessionFindFirstArgs>(args?: SelectSubset<T, UploadSessionFindFirstArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UploadSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionFindFirstOrThrowArgs} args - Arguments to find a UploadSession
     * @example
     * // Get one UploadSession
     * const uploadSession = await prisma.uploadSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UploadSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, UploadSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UploadSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UploadSessions
     * const uploadSessions = await prisma.uploadSession.findMany()
     * 
     * // Get first 10 UploadSessions
     * const uploadSessions = await prisma.uploadSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const uploadSessionWithIdOnly = await prisma.uploadSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UploadSessionFindManyArgs>(args?: SelectSubset<T, UploadSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UploadSession.
     * @param {UploadSessionCreateArgs} args - Arguments to create a UploadSession.
     * @example
     * // Create one UploadSession
     * const UploadSession = await prisma.uploadSession.create({
     *   data: {
     *     // ... data to create a UploadSession
     *   }
     * })
     * 
     */
    create<T extends UploadSessionCreateArgs>(args: SelectSubset<T, UploadSessionCreateArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UploadSessions.
     * @param {UploadSessionCreateManyArgs} args - Arguments to create many UploadSessions.
     * @example
     * // Create many UploadSessions
     * const uploadSession = await prisma.uploadSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UploadSessionCreateManyArgs>(args?: SelectSubset<T, UploadSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UploadSessions and returns the data saved in the database.
     * @param {UploadSessionCreateManyAndReturnArgs} args - Arguments to create many UploadSessions.
     * @example
     * // Create many UploadSessions
     * const uploadSession = await prisma.uploadSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UploadSessions and only return the `id`
     * const uploadSessionWithIdOnly = await prisma.uploadSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UploadSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, UploadSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UploadSession.
     * @param {UploadSessionDeleteArgs} args - Arguments to delete one UploadSession.
     * @example
     * // Delete one UploadSession
     * const UploadSession = await prisma.uploadSession.delete({
     *   where: {
     *     // ... filter to delete one UploadSession
     *   }
     * })
     * 
     */
    delete<T extends UploadSessionDeleteArgs>(args: SelectSubset<T, UploadSessionDeleteArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UploadSession.
     * @param {UploadSessionUpdateArgs} args - Arguments to update one UploadSession.
     * @example
     * // Update one UploadSession
     * const uploadSession = await prisma.uploadSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UploadSessionUpdateArgs>(args: SelectSubset<T, UploadSessionUpdateArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UploadSessions.
     * @param {UploadSessionDeleteManyArgs} args - Arguments to filter UploadSessions to delete.
     * @example
     * // Delete a few UploadSessions
     * const { count } = await prisma.uploadSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UploadSessionDeleteManyArgs>(args?: SelectSubset<T, UploadSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UploadSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UploadSessions
     * const uploadSession = await prisma.uploadSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UploadSessionUpdateManyArgs>(args: SelectSubset<T, UploadSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UploadSessions and returns the data updated in the database.
     * @param {UploadSessionUpdateManyAndReturnArgs} args - Arguments to update many UploadSessions.
     * @example
     * // Update many UploadSessions
     * const uploadSession = await prisma.uploadSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UploadSessions and only return the `id`
     * const uploadSessionWithIdOnly = await prisma.uploadSession.updateManyAndReturn({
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
    updateManyAndReturn<T extends UploadSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, UploadSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UploadSession.
     * @param {UploadSessionUpsertArgs} args - Arguments to update or create a UploadSession.
     * @example
     * // Update or create a UploadSession
     * const uploadSession = await prisma.uploadSession.upsert({
     *   create: {
     *     // ... data to create a UploadSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UploadSession we want to update
     *   }
     * })
     */
    upsert<T extends UploadSessionUpsertArgs>(args: SelectSubset<T, UploadSessionUpsertArgs<ExtArgs>>): Prisma__UploadSessionClient<$Result.GetResult<Prisma.$UploadSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UploadSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionCountArgs} args - Arguments to filter UploadSessions to count.
     * @example
     * // Count the number of UploadSessions
     * const count = await prisma.uploadSession.count({
     *   where: {
     *     // ... the filter for the UploadSessions we want to count
     *   }
     * })
    **/
    count<T extends UploadSessionCountArgs>(
      args?: Subset<T, UploadSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UploadSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UploadSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UploadSessionAggregateArgs>(args: Subset<T, UploadSessionAggregateArgs>): Prisma.PrismaPromise<GetUploadSessionAggregateType<T>>

    /**
     * Group by UploadSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UploadSessionGroupByArgs} args - Group by arguments.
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
      T extends UploadSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UploadSessionGroupByArgs['orderBy'] }
        : { orderBy?: UploadSessionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UploadSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUploadSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UploadSession model
   */
  readonly fields: UploadSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UploadSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UploadSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the UploadSession model
   */
  interface UploadSessionFieldRefs {
    readonly id: FieldRef<"UploadSession", 'String'>
    readonly hubId: FieldRef<"UploadSession", 'String'>
    readonly batchChecksum: FieldRef<"UploadSession", 'String'>
    readonly totalChunks: FieldRef<"UploadSession", 'Int'>
    readonly receivedChunksJson: FieldRef<"UploadSession", 'Json'>
    readonly status: FieldRef<"UploadSession", 'UploadSessionStatus'>
    readonly createdAt: FieldRef<"UploadSession", 'DateTime'>
    readonly updatedAt: FieldRef<"UploadSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UploadSession findUnique
   */
  export type UploadSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter, which UploadSession to fetch.
     */
    where: UploadSessionWhereUniqueInput
  }

  /**
   * UploadSession findUniqueOrThrow
   */
  export type UploadSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter, which UploadSession to fetch.
     */
    where: UploadSessionWhereUniqueInput
  }

  /**
   * UploadSession findFirst
   */
  export type UploadSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter, which UploadSession to fetch.
     */
    where?: UploadSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UploadSessions to fetch.
     */
    orderBy?: UploadSessionOrderByWithRelationInput | UploadSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UploadSessions.
     */
    cursor?: UploadSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UploadSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UploadSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UploadSessions.
     */
    distinct?: UploadSessionScalarFieldEnum | UploadSessionScalarFieldEnum[]
  }

  /**
   * UploadSession findFirstOrThrow
   */
  export type UploadSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter, which UploadSession to fetch.
     */
    where?: UploadSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UploadSessions to fetch.
     */
    orderBy?: UploadSessionOrderByWithRelationInput | UploadSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UploadSessions.
     */
    cursor?: UploadSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UploadSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UploadSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UploadSessions.
     */
    distinct?: UploadSessionScalarFieldEnum | UploadSessionScalarFieldEnum[]
  }

  /**
   * UploadSession findMany
   */
  export type UploadSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter, which UploadSessions to fetch.
     */
    where?: UploadSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UploadSessions to fetch.
     */
    orderBy?: UploadSessionOrderByWithRelationInput | UploadSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UploadSessions.
     */
    cursor?: UploadSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UploadSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UploadSessions.
     */
    skip?: number
    distinct?: UploadSessionScalarFieldEnum | UploadSessionScalarFieldEnum[]
  }

  /**
   * UploadSession create
   */
  export type UploadSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * The data needed to create a UploadSession.
     */
    data: XOR<UploadSessionCreateInput, UploadSessionUncheckedCreateInput>
  }

  /**
   * UploadSession createMany
   */
  export type UploadSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UploadSessions.
     */
    data: UploadSessionCreateManyInput | UploadSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UploadSession createManyAndReturn
   */
  export type UploadSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * The data used to create many UploadSessions.
     */
    data: UploadSessionCreateManyInput | UploadSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UploadSession update
   */
  export type UploadSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * The data needed to update a UploadSession.
     */
    data: XOR<UploadSessionUpdateInput, UploadSessionUncheckedUpdateInput>
    /**
     * Choose, which UploadSession to update.
     */
    where: UploadSessionWhereUniqueInput
  }

  /**
   * UploadSession updateMany
   */
  export type UploadSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UploadSessions.
     */
    data: XOR<UploadSessionUpdateManyMutationInput, UploadSessionUncheckedUpdateManyInput>
    /**
     * Filter which UploadSessions to update
     */
    where?: UploadSessionWhereInput
    /**
     * Limit how many UploadSessions to update.
     */
    limit?: number
  }

  /**
   * UploadSession updateManyAndReturn
   */
  export type UploadSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * The data used to update UploadSessions.
     */
    data: XOR<UploadSessionUpdateManyMutationInput, UploadSessionUncheckedUpdateManyInput>
    /**
     * Filter which UploadSessions to update
     */
    where?: UploadSessionWhereInput
    /**
     * Limit how many UploadSessions to update.
     */
    limit?: number
  }

  /**
   * UploadSession upsert
   */
  export type UploadSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * The filter to search for the UploadSession to update in case it exists.
     */
    where: UploadSessionWhereUniqueInput
    /**
     * In case the UploadSession found by the `where` argument doesn't exist, create a new UploadSession with this data.
     */
    create: XOR<UploadSessionCreateInput, UploadSessionUncheckedCreateInput>
    /**
     * In case the UploadSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UploadSessionUpdateInput, UploadSessionUncheckedUpdateInput>
  }

  /**
   * UploadSession delete
   */
  export type UploadSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
    /**
     * Filter which UploadSession to delete.
     */
    where: UploadSessionWhereUniqueInput
  }

  /**
   * UploadSession deleteMany
   */
  export type UploadSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UploadSessions to delete
     */
    where?: UploadSessionWhereInput
    /**
     * Limit how many UploadSessions to delete.
     */
    limit?: number
  }

  /**
   * UploadSession without action
   */
  export type UploadSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UploadSession
     */
    select?: UploadSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UploadSession
     */
    omit?: UploadSessionOmit<ExtArgs> | null
  }


  /**
   * Model AnswerSheet
   */

  export type AggregateAnswerSheet = {
    _count: AnswerSheetCountAggregateOutputType | null
    _avg: AnswerSheetAvgAggregateOutputType | null
    _sum: AnswerSheetSumAggregateOutputType | null
    _min: AnswerSheetMinAggregateOutputType | null
    _max: AnswerSheetMaxAggregateOutputType | null
  }

  export type AnswerSheetAvgAggregateOutputType = {
    shiftId: number | null
  }

  export type AnswerSheetSumAggregateOutputType = {
    shiftId: number | null
  }

  export type AnswerSheetMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    barcode: string | null
    objectKey: string | null
    imageSha256: string | null
    ingestStatus: $Enums.SheetIngestStatus | null
    dispositionReason: string | null
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type AnswerSheetMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    barcode: string | null
    objectKey: string | null
    imageSha256: string | null
    ingestStatus: $Enums.SheetIngestStatus | null
    dispositionReason: string | null
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type AnswerSheetCountAggregateOutputType = {
    id: number
    applicantId: number
    shiftId: number
    barcode: number
    objectKey: number
    imageSha256: number
    ingestStatus: number
    parsedResponses: number
    dispositionReason: number
    operatorId: number
    resolvedAt: number
    createdAt: number
    _all: number
  }


  export type AnswerSheetAvgAggregateInputType = {
    shiftId?: true
  }

  export type AnswerSheetSumAggregateInputType = {
    shiftId?: true
  }

  export type AnswerSheetMinAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    barcode?: true
    objectKey?: true
    imageSha256?: true
    ingestStatus?: true
    dispositionReason?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type AnswerSheetMaxAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    barcode?: true
    objectKey?: true
    imageSha256?: true
    ingestStatus?: true
    dispositionReason?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type AnswerSheetCountAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    barcode?: true
    objectKey?: true
    imageSha256?: true
    ingestStatus?: true
    parsedResponses?: true
    dispositionReason?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
    _all?: true
  }

  export type AnswerSheetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerSheet to aggregate.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnswerSheets
    **/
    _count?: true | AnswerSheetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnswerSheetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnswerSheetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnswerSheetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnswerSheetMaxAggregateInputType
  }

  export type GetAnswerSheetAggregateType<T extends AnswerSheetAggregateArgs> = {
        [P in keyof T & keyof AggregateAnswerSheet]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnswerSheet[P]>
      : GetScalarType<T[P], AggregateAnswerSheet[P]>
  }




  export type AnswerSheetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerSheetWhereInput
    orderBy?: AnswerSheetOrderByWithAggregationInput | AnswerSheetOrderByWithAggregationInput[]
    by: AnswerSheetScalarFieldEnum[] | AnswerSheetScalarFieldEnum
    having?: AnswerSheetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnswerSheetCountAggregateInputType | true
    _avg?: AnswerSheetAvgAggregateInputType
    _sum?: AnswerSheetSumAggregateInputType
    _min?: AnswerSheetMinAggregateInputType
    _max?: AnswerSheetMaxAggregateInputType
  }

  export type AnswerSheetGroupByOutputType = {
    id: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus: $Enums.SheetIngestStatus
    parsedResponses: JsonValue | null
    dispositionReason: string | null
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date
    _count: AnswerSheetCountAggregateOutputType | null
    _avg: AnswerSheetAvgAggregateOutputType | null
    _sum: AnswerSheetSumAggregateOutputType | null
    _min: AnswerSheetMinAggregateOutputType | null
    _max: AnswerSheetMaxAggregateOutputType | null
  }

  type GetAnswerSheetGroupByPayload<T extends AnswerSheetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnswerSheetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnswerSheetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnswerSheetGroupByOutputType[P]>
            : GetScalarType<T[P], AnswerSheetGroupByOutputType[P]>
        }
      >
    >


  export type AnswerSheetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    barcode?: boolean
    objectKey?: boolean
    imageSha256?: boolean
    ingestStatus?: boolean
    parsedResponses?: boolean
    dispositionReason?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
    evaluations?: boolean | AnswerSheet$evaluationsArgs<ExtArgs>
    manualReview?: boolean | AnswerSheet$manualReviewArgs<ExtArgs>
    _count?: boolean | AnswerSheetCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    barcode?: boolean
    objectKey?: boolean
    imageSha256?: boolean
    ingestStatus?: boolean
    parsedResponses?: boolean
    dispositionReason?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    barcode?: boolean
    objectKey?: boolean
    imageSha256?: boolean
    ingestStatus?: boolean
    parsedResponses?: boolean
    dispositionReason?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectScalar = {
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    barcode?: boolean
    objectKey?: boolean
    imageSha256?: boolean
    ingestStatus?: boolean
    parsedResponses?: boolean
    dispositionReason?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }

  export type AnswerSheetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "shiftId" | "barcode" | "objectKey" | "imageSha256" | "ingestStatus" | "parsedResponses" | "dispositionReason" | "operatorId" | "resolvedAt" | "createdAt", ExtArgs["result"]["answerSheet"]>
  export type AnswerSheetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | AnswerSheet$evaluationsArgs<ExtArgs>
    manualReview?: boolean | AnswerSheet$manualReviewArgs<ExtArgs>
    _count?: boolean | AnswerSheetCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnswerSheetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AnswerSheetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AnswerSheetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnswerSheet"
    objects: {
      evaluations: Prisma.$SheetEvaluationPayload<ExtArgs>[]
      manualReview: Prisma.$ManualReviewTaskPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      shiftId: number
      barcode: string
      objectKey: string
      imageSha256: string
      ingestStatus: $Enums.SheetIngestStatus
      parsedResponses: Prisma.JsonValue | null
      dispositionReason: string | null
      operatorId: string | null
      resolvedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["answerSheet"]>
    composites: {}
  }

  type AnswerSheetGetPayload<S extends boolean | null | undefined | AnswerSheetDefaultArgs> = $Result.GetResult<Prisma.$AnswerSheetPayload, S>

  type AnswerSheetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnswerSheetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnswerSheetCountAggregateInputType | true
    }

  export interface AnswerSheetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnswerSheet'], meta: { name: 'AnswerSheet' } }
    /**
     * Find zero or one AnswerSheet that matches the filter.
     * @param {AnswerSheetFindUniqueArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnswerSheetFindUniqueArgs>(args: SelectSubset<T, AnswerSheetFindUniqueArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnswerSheet that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnswerSheetFindUniqueOrThrowArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnswerSheetFindUniqueOrThrowArgs>(args: SelectSubset<T, AnswerSheetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerSheet that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindFirstArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnswerSheetFindFirstArgs>(args?: SelectSubset<T, AnswerSheetFindFirstArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerSheet that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindFirstOrThrowArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnswerSheetFindFirstOrThrowArgs>(args?: SelectSubset<T, AnswerSheetFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnswerSheets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnswerSheets
     * const answerSheets = await prisma.answerSheet.findMany()
     * 
     * // Get first 10 AnswerSheets
     * const answerSheets = await prisma.answerSheet.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnswerSheetFindManyArgs>(args?: SelectSubset<T, AnswerSheetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnswerSheet.
     * @param {AnswerSheetCreateArgs} args - Arguments to create a AnswerSheet.
     * @example
     * // Create one AnswerSheet
     * const AnswerSheet = await prisma.answerSheet.create({
     *   data: {
     *     // ... data to create a AnswerSheet
     *   }
     * })
     * 
     */
    create<T extends AnswerSheetCreateArgs>(args: SelectSubset<T, AnswerSheetCreateArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnswerSheets.
     * @param {AnswerSheetCreateManyArgs} args - Arguments to create many AnswerSheets.
     * @example
     * // Create many AnswerSheets
     * const answerSheet = await prisma.answerSheet.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnswerSheetCreateManyArgs>(args?: SelectSubset<T, AnswerSheetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnswerSheets and returns the data saved in the database.
     * @param {AnswerSheetCreateManyAndReturnArgs} args - Arguments to create many AnswerSheets.
     * @example
     * // Create many AnswerSheets
     * const answerSheet = await prisma.answerSheet.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnswerSheets and only return the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnswerSheetCreateManyAndReturnArgs>(args?: SelectSubset<T, AnswerSheetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnswerSheet.
     * @param {AnswerSheetDeleteArgs} args - Arguments to delete one AnswerSheet.
     * @example
     * // Delete one AnswerSheet
     * const AnswerSheet = await prisma.answerSheet.delete({
     *   where: {
     *     // ... filter to delete one AnswerSheet
     *   }
     * })
     * 
     */
    delete<T extends AnswerSheetDeleteArgs>(args: SelectSubset<T, AnswerSheetDeleteArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnswerSheet.
     * @param {AnswerSheetUpdateArgs} args - Arguments to update one AnswerSheet.
     * @example
     * // Update one AnswerSheet
     * const answerSheet = await prisma.answerSheet.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnswerSheetUpdateArgs>(args: SelectSubset<T, AnswerSheetUpdateArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnswerSheets.
     * @param {AnswerSheetDeleteManyArgs} args - Arguments to filter AnswerSheets to delete.
     * @example
     * // Delete a few AnswerSheets
     * const { count } = await prisma.answerSheet.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnswerSheetDeleteManyArgs>(args?: SelectSubset<T, AnswerSheetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnswerSheets
     * const answerSheet = await prisma.answerSheet.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnswerSheetUpdateManyArgs>(args: SelectSubset<T, AnswerSheetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerSheets and returns the data updated in the database.
     * @param {AnswerSheetUpdateManyAndReturnArgs} args - Arguments to update many AnswerSheets.
     * @example
     * // Update many AnswerSheets
     * const answerSheet = await prisma.answerSheet.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnswerSheets and only return the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.updateManyAndReturn({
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
    updateManyAndReturn<T extends AnswerSheetUpdateManyAndReturnArgs>(args: SelectSubset<T, AnswerSheetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnswerSheet.
     * @param {AnswerSheetUpsertArgs} args - Arguments to update or create a AnswerSheet.
     * @example
     * // Update or create a AnswerSheet
     * const answerSheet = await prisma.answerSheet.upsert({
     *   create: {
     *     // ... data to create a AnswerSheet
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnswerSheet we want to update
     *   }
     * })
     */
    upsert<T extends AnswerSheetUpsertArgs>(args: SelectSubset<T, AnswerSheetUpsertArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnswerSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetCountArgs} args - Arguments to filter AnswerSheets to count.
     * @example
     * // Count the number of AnswerSheets
     * const count = await prisma.answerSheet.count({
     *   where: {
     *     // ... the filter for the AnswerSheets we want to count
     *   }
     * })
    **/
    count<T extends AnswerSheetCountArgs>(
      args?: Subset<T, AnswerSheetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnswerSheetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnswerSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnswerSheetAggregateArgs>(args: Subset<T, AnswerSheetAggregateArgs>): Prisma.PrismaPromise<GetAnswerSheetAggregateType<T>>

    /**
     * Group by AnswerSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetGroupByArgs} args - Group by arguments.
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
      T extends AnswerSheetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnswerSheetGroupByArgs['orderBy'] }
        : { orderBy?: AnswerSheetGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AnswerSheetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnswerSheetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnswerSheet model
   */
  readonly fields: AnswerSheetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnswerSheet.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnswerSheetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    evaluations<T extends AnswerSheet$evaluationsArgs<ExtArgs> = {}>(args?: Subset<T, AnswerSheet$evaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    manualReview<T extends AnswerSheet$manualReviewArgs<ExtArgs> = {}>(args?: Subset<T, AnswerSheet$manualReviewArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AnswerSheet model
   */
  interface AnswerSheetFieldRefs {
    readonly id: FieldRef<"AnswerSheet", 'String'>
    readonly applicantId: FieldRef<"AnswerSheet", 'String'>
    readonly shiftId: FieldRef<"AnswerSheet", 'Int'>
    readonly barcode: FieldRef<"AnswerSheet", 'String'>
    readonly objectKey: FieldRef<"AnswerSheet", 'String'>
    readonly imageSha256: FieldRef<"AnswerSheet", 'String'>
    readonly ingestStatus: FieldRef<"AnswerSheet", 'SheetIngestStatus'>
    readonly parsedResponses: FieldRef<"AnswerSheet", 'Json'>
    readonly dispositionReason: FieldRef<"AnswerSheet", 'String'>
    readonly operatorId: FieldRef<"AnswerSheet", 'String'>
    readonly resolvedAt: FieldRef<"AnswerSheet", 'DateTime'>
    readonly createdAt: FieldRef<"AnswerSheet", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnswerSheet findUnique
   */
  export type AnswerSheetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet findUniqueOrThrow
   */
  export type AnswerSheetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet findFirst
   */
  export type AnswerSheetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerSheets.
     */
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet findFirstOrThrow
   */
  export type AnswerSheetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerSheets.
     */
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet findMany
   */
  export type AnswerSheetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheets to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet create
   */
  export type AnswerSheetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The data needed to create a AnswerSheet.
     */
    data: XOR<AnswerSheetCreateInput, AnswerSheetUncheckedCreateInput>
  }

  /**
   * AnswerSheet createMany
   */
  export type AnswerSheetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnswerSheets.
     */
    data: AnswerSheetCreateManyInput | AnswerSheetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerSheet createManyAndReturn
   */
  export type AnswerSheetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * The data used to create many AnswerSheets.
     */
    data: AnswerSheetCreateManyInput | AnswerSheetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerSheet update
   */
  export type AnswerSheetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The data needed to update a AnswerSheet.
     */
    data: XOR<AnswerSheetUpdateInput, AnswerSheetUncheckedUpdateInput>
    /**
     * Choose, which AnswerSheet to update.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet updateMany
   */
  export type AnswerSheetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnswerSheets.
     */
    data: XOR<AnswerSheetUpdateManyMutationInput, AnswerSheetUncheckedUpdateManyInput>
    /**
     * Filter which AnswerSheets to update
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to update.
     */
    limit?: number
  }

  /**
   * AnswerSheet updateManyAndReturn
   */
  export type AnswerSheetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * The data used to update AnswerSheets.
     */
    data: XOR<AnswerSheetUpdateManyMutationInput, AnswerSheetUncheckedUpdateManyInput>
    /**
     * Filter which AnswerSheets to update
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to update.
     */
    limit?: number
  }

  /**
   * AnswerSheet upsert
   */
  export type AnswerSheetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The filter to search for the AnswerSheet to update in case it exists.
     */
    where: AnswerSheetWhereUniqueInput
    /**
     * In case the AnswerSheet found by the `where` argument doesn't exist, create a new AnswerSheet with this data.
     */
    create: XOR<AnswerSheetCreateInput, AnswerSheetUncheckedCreateInput>
    /**
     * In case the AnswerSheet was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnswerSheetUpdateInput, AnswerSheetUncheckedUpdateInput>
  }

  /**
   * AnswerSheet delete
   */
  export type AnswerSheetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter which AnswerSheet to delete.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet deleteMany
   */
  export type AnswerSheetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerSheets to delete
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to delete.
     */
    limit?: number
  }

  /**
   * AnswerSheet.evaluations
   */
  export type AnswerSheet$evaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    where?: SheetEvaluationWhereInput
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    cursor?: SheetEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * AnswerSheet.manualReview
   */
  export type AnswerSheet$manualReviewArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    where?: ManualReviewTaskWhereInput
  }

  /**
   * AnswerSheet without action
   */
  export type AnswerSheetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
  }


  /**
   * Model ManualReviewTask
   */

  export type AggregateManualReviewTask = {
    _count: ManualReviewTaskCountAggregateOutputType | null
    _min: ManualReviewTaskMinAggregateOutputType | null
    _max: ManualReviewTaskMaxAggregateOutputType | null
  }

  export type ManualReviewTaskMinAggregateOutputType = {
    id: string | null
    sheetId: string | null
    reason: string | null
    assignedTo: string | null
    disposition: $Enums.ReviewDisposition | null
    resolvedAt: Date | null
  }

  export type ManualReviewTaskMaxAggregateOutputType = {
    id: string | null
    sheetId: string | null
    reason: string | null
    assignedTo: string | null
    disposition: $Enums.ReviewDisposition | null
    resolvedAt: Date | null
  }

  export type ManualReviewTaskCountAggregateOutputType = {
    id: number
    sheetId: number
    reason: number
    assignedTo: number
    resolvedResponses: number
    disposition: number
    resolvedAt: number
    _all: number
  }


  export type ManualReviewTaskMinAggregateInputType = {
    id?: true
    sheetId?: true
    reason?: true
    assignedTo?: true
    disposition?: true
    resolvedAt?: true
  }

  export type ManualReviewTaskMaxAggregateInputType = {
    id?: true
    sheetId?: true
    reason?: true
    assignedTo?: true
    disposition?: true
    resolvedAt?: true
  }

  export type ManualReviewTaskCountAggregateInputType = {
    id?: true
    sheetId?: true
    reason?: true
    assignedTo?: true
    resolvedResponses?: true
    disposition?: true
    resolvedAt?: true
    _all?: true
  }

  export type ManualReviewTaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManualReviewTask to aggregate.
     */
    where?: ManualReviewTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualReviewTasks to fetch.
     */
    orderBy?: ManualReviewTaskOrderByWithRelationInput | ManualReviewTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ManualReviewTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualReviewTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualReviewTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ManualReviewTasks
    **/
    _count?: true | ManualReviewTaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ManualReviewTaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ManualReviewTaskMaxAggregateInputType
  }

  export type GetManualReviewTaskAggregateType<T extends ManualReviewTaskAggregateArgs> = {
        [P in keyof T & keyof AggregateManualReviewTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateManualReviewTask[P]>
      : GetScalarType<T[P], AggregateManualReviewTask[P]>
  }




  export type ManualReviewTaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManualReviewTaskWhereInput
    orderBy?: ManualReviewTaskOrderByWithAggregationInput | ManualReviewTaskOrderByWithAggregationInput[]
    by: ManualReviewTaskScalarFieldEnum[] | ManualReviewTaskScalarFieldEnum
    having?: ManualReviewTaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ManualReviewTaskCountAggregateInputType | true
    _min?: ManualReviewTaskMinAggregateInputType
    _max?: ManualReviewTaskMaxAggregateInputType
  }

  export type ManualReviewTaskGroupByOutputType = {
    id: string
    sheetId: string
    reason: string
    assignedTo: string | null
    resolvedResponses: JsonValue | null
    disposition: $Enums.ReviewDisposition
    resolvedAt: Date | null
    _count: ManualReviewTaskCountAggregateOutputType | null
    _min: ManualReviewTaskMinAggregateOutputType | null
    _max: ManualReviewTaskMaxAggregateOutputType | null
  }

  type GetManualReviewTaskGroupByPayload<T extends ManualReviewTaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ManualReviewTaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ManualReviewTaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ManualReviewTaskGroupByOutputType[P]>
            : GetScalarType<T[P], ManualReviewTaskGroupByOutputType[P]>
        }
      >
    >


  export type ManualReviewTaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    reason?: boolean
    assignedTo?: boolean
    resolvedResponses?: boolean
    disposition?: boolean
    resolvedAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manualReviewTask"]>

  export type ManualReviewTaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    reason?: boolean
    assignedTo?: boolean
    resolvedResponses?: boolean
    disposition?: boolean
    resolvedAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manualReviewTask"]>

  export type ManualReviewTaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    reason?: boolean
    assignedTo?: boolean
    resolvedResponses?: boolean
    disposition?: boolean
    resolvedAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manualReviewTask"]>

  export type ManualReviewTaskSelectScalar = {
    id?: boolean
    sheetId?: boolean
    reason?: boolean
    assignedTo?: boolean
    resolvedResponses?: boolean
    disposition?: boolean
    resolvedAt?: boolean
  }

  export type ManualReviewTaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sheetId" | "reason" | "assignedTo" | "resolvedResponses" | "disposition" | "resolvedAt", ExtArgs["result"]["manualReviewTask"]>
  export type ManualReviewTaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }
  export type ManualReviewTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }
  export type ManualReviewTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
  }

  export type $ManualReviewTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ManualReviewTask"
    objects: {
      sheet: Prisma.$AnswerSheetPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sheetId: string
      reason: string
      assignedTo: string | null
      resolvedResponses: Prisma.JsonValue | null
      disposition: $Enums.ReviewDisposition
      resolvedAt: Date | null
    }, ExtArgs["result"]["manualReviewTask"]>
    composites: {}
  }

  type ManualReviewTaskGetPayload<S extends boolean | null | undefined | ManualReviewTaskDefaultArgs> = $Result.GetResult<Prisma.$ManualReviewTaskPayload, S>

  type ManualReviewTaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ManualReviewTaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ManualReviewTaskCountAggregateInputType | true
    }

  export interface ManualReviewTaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ManualReviewTask'], meta: { name: 'ManualReviewTask' } }
    /**
     * Find zero or one ManualReviewTask that matches the filter.
     * @param {ManualReviewTaskFindUniqueArgs} args - Arguments to find a ManualReviewTask
     * @example
     * // Get one ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ManualReviewTaskFindUniqueArgs>(args: SelectSubset<T, ManualReviewTaskFindUniqueArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ManualReviewTask that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ManualReviewTaskFindUniqueOrThrowArgs} args - Arguments to find a ManualReviewTask
     * @example
     * // Get one ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ManualReviewTaskFindUniqueOrThrowArgs>(args: SelectSubset<T, ManualReviewTaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ManualReviewTask that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskFindFirstArgs} args - Arguments to find a ManualReviewTask
     * @example
     * // Get one ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ManualReviewTaskFindFirstArgs>(args?: SelectSubset<T, ManualReviewTaskFindFirstArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ManualReviewTask that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskFindFirstOrThrowArgs} args - Arguments to find a ManualReviewTask
     * @example
     * // Get one ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ManualReviewTaskFindFirstOrThrowArgs>(args?: SelectSubset<T, ManualReviewTaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ManualReviewTasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ManualReviewTasks
     * const manualReviewTasks = await prisma.manualReviewTask.findMany()
     * 
     * // Get first 10 ManualReviewTasks
     * const manualReviewTasks = await prisma.manualReviewTask.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const manualReviewTaskWithIdOnly = await prisma.manualReviewTask.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ManualReviewTaskFindManyArgs>(args?: SelectSubset<T, ManualReviewTaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ManualReviewTask.
     * @param {ManualReviewTaskCreateArgs} args - Arguments to create a ManualReviewTask.
     * @example
     * // Create one ManualReviewTask
     * const ManualReviewTask = await prisma.manualReviewTask.create({
     *   data: {
     *     // ... data to create a ManualReviewTask
     *   }
     * })
     * 
     */
    create<T extends ManualReviewTaskCreateArgs>(args: SelectSubset<T, ManualReviewTaskCreateArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ManualReviewTasks.
     * @param {ManualReviewTaskCreateManyArgs} args - Arguments to create many ManualReviewTasks.
     * @example
     * // Create many ManualReviewTasks
     * const manualReviewTask = await prisma.manualReviewTask.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ManualReviewTaskCreateManyArgs>(args?: SelectSubset<T, ManualReviewTaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ManualReviewTasks and returns the data saved in the database.
     * @param {ManualReviewTaskCreateManyAndReturnArgs} args - Arguments to create many ManualReviewTasks.
     * @example
     * // Create many ManualReviewTasks
     * const manualReviewTask = await prisma.manualReviewTask.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ManualReviewTasks and only return the `id`
     * const manualReviewTaskWithIdOnly = await prisma.manualReviewTask.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ManualReviewTaskCreateManyAndReturnArgs>(args?: SelectSubset<T, ManualReviewTaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ManualReviewTask.
     * @param {ManualReviewTaskDeleteArgs} args - Arguments to delete one ManualReviewTask.
     * @example
     * // Delete one ManualReviewTask
     * const ManualReviewTask = await prisma.manualReviewTask.delete({
     *   where: {
     *     // ... filter to delete one ManualReviewTask
     *   }
     * })
     * 
     */
    delete<T extends ManualReviewTaskDeleteArgs>(args: SelectSubset<T, ManualReviewTaskDeleteArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ManualReviewTask.
     * @param {ManualReviewTaskUpdateArgs} args - Arguments to update one ManualReviewTask.
     * @example
     * // Update one ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ManualReviewTaskUpdateArgs>(args: SelectSubset<T, ManualReviewTaskUpdateArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ManualReviewTasks.
     * @param {ManualReviewTaskDeleteManyArgs} args - Arguments to filter ManualReviewTasks to delete.
     * @example
     * // Delete a few ManualReviewTasks
     * const { count } = await prisma.manualReviewTask.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ManualReviewTaskDeleteManyArgs>(args?: SelectSubset<T, ManualReviewTaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ManualReviewTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ManualReviewTasks
     * const manualReviewTask = await prisma.manualReviewTask.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ManualReviewTaskUpdateManyArgs>(args: SelectSubset<T, ManualReviewTaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ManualReviewTasks and returns the data updated in the database.
     * @param {ManualReviewTaskUpdateManyAndReturnArgs} args - Arguments to update many ManualReviewTasks.
     * @example
     * // Update many ManualReviewTasks
     * const manualReviewTask = await prisma.manualReviewTask.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ManualReviewTasks and only return the `id`
     * const manualReviewTaskWithIdOnly = await prisma.manualReviewTask.updateManyAndReturn({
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
    updateManyAndReturn<T extends ManualReviewTaskUpdateManyAndReturnArgs>(args: SelectSubset<T, ManualReviewTaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ManualReviewTask.
     * @param {ManualReviewTaskUpsertArgs} args - Arguments to update or create a ManualReviewTask.
     * @example
     * // Update or create a ManualReviewTask
     * const manualReviewTask = await prisma.manualReviewTask.upsert({
     *   create: {
     *     // ... data to create a ManualReviewTask
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ManualReviewTask we want to update
     *   }
     * })
     */
    upsert<T extends ManualReviewTaskUpsertArgs>(args: SelectSubset<T, ManualReviewTaskUpsertArgs<ExtArgs>>): Prisma__ManualReviewTaskClient<$Result.GetResult<Prisma.$ManualReviewTaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ManualReviewTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskCountArgs} args - Arguments to filter ManualReviewTasks to count.
     * @example
     * // Count the number of ManualReviewTasks
     * const count = await prisma.manualReviewTask.count({
     *   where: {
     *     // ... the filter for the ManualReviewTasks we want to count
     *   }
     * })
    **/
    count<T extends ManualReviewTaskCountArgs>(
      args?: Subset<T, ManualReviewTaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ManualReviewTaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ManualReviewTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ManualReviewTaskAggregateArgs>(args: Subset<T, ManualReviewTaskAggregateArgs>): Prisma.PrismaPromise<GetManualReviewTaskAggregateType<T>>

    /**
     * Group by ManualReviewTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManualReviewTaskGroupByArgs} args - Group by arguments.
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
      T extends ManualReviewTaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ManualReviewTaskGroupByArgs['orderBy'] }
        : { orderBy?: ManualReviewTaskGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ManualReviewTaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetManualReviewTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ManualReviewTask model
   */
  readonly fields: ManualReviewTaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ManualReviewTask.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ManualReviewTaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sheet<T extends AnswerSheetDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnswerSheetDefaultArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ManualReviewTask model
   */
  interface ManualReviewTaskFieldRefs {
    readonly id: FieldRef<"ManualReviewTask", 'String'>
    readonly sheetId: FieldRef<"ManualReviewTask", 'String'>
    readonly reason: FieldRef<"ManualReviewTask", 'String'>
    readonly assignedTo: FieldRef<"ManualReviewTask", 'String'>
    readonly resolvedResponses: FieldRef<"ManualReviewTask", 'Json'>
    readonly disposition: FieldRef<"ManualReviewTask", 'ReviewDisposition'>
    readonly resolvedAt: FieldRef<"ManualReviewTask", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ManualReviewTask findUnique
   */
  export type ManualReviewTaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter, which ManualReviewTask to fetch.
     */
    where: ManualReviewTaskWhereUniqueInput
  }

  /**
   * ManualReviewTask findUniqueOrThrow
   */
  export type ManualReviewTaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter, which ManualReviewTask to fetch.
     */
    where: ManualReviewTaskWhereUniqueInput
  }

  /**
   * ManualReviewTask findFirst
   */
  export type ManualReviewTaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter, which ManualReviewTask to fetch.
     */
    where?: ManualReviewTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualReviewTasks to fetch.
     */
    orderBy?: ManualReviewTaskOrderByWithRelationInput | ManualReviewTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManualReviewTasks.
     */
    cursor?: ManualReviewTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualReviewTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualReviewTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManualReviewTasks.
     */
    distinct?: ManualReviewTaskScalarFieldEnum | ManualReviewTaskScalarFieldEnum[]
  }

  /**
   * ManualReviewTask findFirstOrThrow
   */
  export type ManualReviewTaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter, which ManualReviewTask to fetch.
     */
    where?: ManualReviewTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualReviewTasks to fetch.
     */
    orderBy?: ManualReviewTaskOrderByWithRelationInput | ManualReviewTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManualReviewTasks.
     */
    cursor?: ManualReviewTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualReviewTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualReviewTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManualReviewTasks.
     */
    distinct?: ManualReviewTaskScalarFieldEnum | ManualReviewTaskScalarFieldEnum[]
  }

  /**
   * ManualReviewTask findMany
   */
  export type ManualReviewTaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter, which ManualReviewTasks to fetch.
     */
    where?: ManualReviewTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManualReviewTasks to fetch.
     */
    orderBy?: ManualReviewTaskOrderByWithRelationInput | ManualReviewTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ManualReviewTasks.
     */
    cursor?: ManualReviewTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManualReviewTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManualReviewTasks.
     */
    skip?: number
    distinct?: ManualReviewTaskScalarFieldEnum | ManualReviewTaskScalarFieldEnum[]
  }

  /**
   * ManualReviewTask create
   */
  export type ManualReviewTaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * The data needed to create a ManualReviewTask.
     */
    data: XOR<ManualReviewTaskCreateInput, ManualReviewTaskUncheckedCreateInput>
  }

  /**
   * ManualReviewTask createMany
   */
  export type ManualReviewTaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ManualReviewTasks.
     */
    data: ManualReviewTaskCreateManyInput | ManualReviewTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ManualReviewTask createManyAndReturn
   */
  export type ManualReviewTaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * The data used to create many ManualReviewTasks.
     */
    data: ManualReviewTaskCreateManyInput | ManualReviewTaskCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ManualReviewTask update
   */
  export type ManualReviewTaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * The data needed to update a ManualReviewTask.
     */
    data: XOR<ManualReviewTaskUpdateInput, ManualReviewTaskUncheckedUpdateInput>
    /**
     * Choose, which ManualReviewTask to update.
     */
    where: ManualReviewTaskWhereUniqueInput
  }

  /**
   * ManualReviewTask updateMany
   */
  export type ManualReviewTaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ManualReviewTasks.
     */
    data: XOR<ManualReviewTaskUpdateManyMutationInput, ManualReviewTaskUncheckedUpdateManyInput>
    /**
     * Filter which ManualReviewTasks to update
     */
    where?: ManualReviewTaskWhereInput
    /**
     * Limit how many ManualReviewTasks to update.
     */
    limit?: number
  }

  /**
   * ManualReviewTask updateManyAndReturn
   */
  export type ManualReviewTaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * The data used to update ManualReviewTasks.
     */
    data: XOR<ManualReviewTaskUpdateManyMutationInput, ManualReviewTaskUncheckedUpdateManyInput>
    /**
     * Filter which ManualReviewTasks to update
     */
    where?: ManualReviewTaskWhereInput
    /**
     * Limit how many ManualReviewTasks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ManualReviewTask upsert
   */
  export type ManualReviewTaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * The filter to search for the ManualReviewTask to update in case it exists.
     */
    where: ManualReviewTaskWhereUniqueInput
    /**
     * In case the ManualReviewTask found by the `where` argument doesn't exist, create a new ManualReviewTask with this data.
     */
    create: XOR<ManualReviewTaskCreateInput, ManualReviewTaskUncheckedCreateInput>
    /**
     * In case the ManualReviewTask was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ManualReviewTaskUpdateInput, ManualReviewTaskUncheckedUpdateInput>
  }

  /**
   * ManualReviewTask delete
   */
  export type ManualReviewTaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
    /**
     * Filter which ManualReviewTask to delete.
     */
    where: ManualReviewTaskWhereUniqueInput
  }

  /**
   * ManualReviewTask deleteMany
   */
  export type ManualReviewTaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManualReviewTasks to delete
     */
    where?: ManualReviewTaskWhereInput
    /**
     * Limit how many ManualReviewTasks to delete.
     */
    limit?: number
  }

  /**
   * ManualReviewTask without action
   */
  export type ManualReviewTaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManualReviewTask
     */
    select?: ManualReviewTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ManualReviewTask
     */
    omit?: ManualReviewTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManualReviewTaskInclude<ExtArgs> | null
  }


  /**
   * Model CorruptSheetQuarantine
   */

  export type AggregateCorruptSheetQuarantine = {
    _count: CorruptSheetQuarantineCountAggregateOutputType | null
    _min: CorruptSheetQuarantineMinAggregateOutputType | null
    _max: CorruptSheetQuarantineMaxAggregateOutputType | null
  }

  export type CorruptSheetQuarantineMinAggregateOutputType = {
    id: string | null
    hubId: string | null
    batchId: string | null
    objectKey: string | null
    errorReason: string | null
    resolved: boolean | null
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type CorruptSheetQuarantineMaxAggregateOutputType = {
    id: string | null
    hubId: string | null
    batchId: string | null
    objectKey: string | null
    errorReason: string | null
    resolved: boolean | null
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type CorruptSheetQuarantineCountAggregateOutputType = {
    id: number
    hubId: number
    batchId: number
    objectKey: number
    errorReason: number
    resolved: number
    operatorId: number
    resolvedAt: number
    createdAt: number
    _all: number
  }


  export type CorruptSheetQuarantineMinAggregateInputType = {
    id?: true
    hubId?: true
    batchId?: true
    objectKey?: true
    errorReason?: true
    resolved?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type CorruptSheetQuarantineMaxAggregateInputType = {
    id?: true
    hubId?: true
    batchId?: true
    objectKey?: true
    errorReason?: true
    resolved?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type CorruptSheetQuarantineCountAggregateInputType = {
    id?: true
    hubId?: true
    batchId?: true
    objectKey?: true
    errorReason?: true
    resolved?: true
    operatorId?: true
    resolvedAt?: true
    createdAt?: true
    _all?: true
  }

  export type CorruptSheetQuarantineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CorruptSheetQuarantine to aggregate.
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CorruptSheetQuarantines to fetch.
     */
    orderBy?: CorruptSheetQuarantineOrderByWithRelationInput | CorruptSheetQuarantineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CorruptSheetQuarantineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CorruptSheetQuarantines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CorruptSheetQuarantines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CorruptSheetQuarantines
    **/
    _count?: true | CorruptSheetQuarantineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CorruptSheetQuarantineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CorruptSheetQuarantineMaxAggregateInputType
  }

  export type GetCorruptSheetQuarantineAggregateType<T extends CorruptSheetQuarantineAggregateArgs> = {
        [P in keyof T & keyof AggregateCorruptSheetQuarantine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCorruptSheetQuarantine[P]>
      : GetScalarType<T[P], AggregateCorruptSheetQuarantine[P]>
  }




  export type CorruptSheetQuarantineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CorruptSheetQuarantineWhereInput
    orderBy?: CorruptSheetQuarantineOrderByWithAggregationInput | CorruptSheetQuarantineOrderByWithAggregationInput[]
    by: CorruptSheetQuarantineScalarFieldEnum[] | CorruptSheetQuarantineScalarFieldEnum
    having?: CorruptSheetQuarantineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CorruptSheetQuarantineCountAggregateInputType | true
    _min?: CorruptSheetQuarantineMinAggregateInputType
    _max?: CorruptSheetQuarantineMaxAggregateInputType
  }

  export type CorruptSheetQuarantineGroupByOutputType = {
    id: string
    hubId: string
    batchId: string
    objectKey: string
    errorReason: string
    resolved: boolean
    operatorId: string | null
    resolvedAt: Date | null
    createdAt: Date
    _count: CorruptSheetQuarantineCountAggregateOutputType | null
    _min: CorruptSheetQuarantineMinAggregateOutputType | null
    _max: CorruptSheetQuarantineMaxAggregateOutputType | null
  }

  type GetCorruptSheetQuarantineGroupByPayload<T extends CorruptSheetQuarantineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CorruptSheetQuarantineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CorruptSheetQuarantineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CorruptSheetQuarantineGroupByOutputType[P]>
            : GetScalarType<T[P], CorruptSheetQuarantineGroupByOutputType[P]>
        }
      >
    >


  export type CorruptSheetQuarantineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchId?: boolean
    objectKey?: boolean
    errorReason?: boolean
    resolved?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["corruptSheetQuarantine"]>

  export type CorruptSheetQuarantineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchId?: boolean
    objectKey?: boolean
    errorReason?: boolean
    resolved?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["corruptSheetQuarantine"]>

  export type CorruptSheetQuarantineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hubId?: boolean
    batchId?: boolean
    objectKey?: boolean
    errorReason?: boolean
    resolved?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["corruptSheetQuarantine"]>

  export type CorruptSheetQuarantineSelectScalar = {
    id?: boolean
    hubId?: boolean
    batchId?: boolean
    objectKey?: boolean
    errorReason?: boolean
    resolved?: boolean
    operatorId?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }

  export type CorruptSheetQuarantineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "hubId" | "batchId" | "objectKey" | "errorReason" | "resolved" | "operatorId" | "resolvedAt" | "createdAt", ExtArgs["result"]["corruptSheetQuarantine"]>

  export type $CorruptSheetQuarantinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CorruptSheetQuarantine"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      hubId: string
      batchId: string
      objectKey: string
      errorReason: string
      resolved: boolean
      operatorId: string | null
      resolvedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["corruptSheetQuarantine"]>
    composites: {}
  }

  type CorruptSheetQuarantineGetPayload<S extends boolean | null | undefined | CorruptSheetQuarantineDefaultArgs> = $Result.GetResult<Prisma.$CorruptSheetQuarantinePayload, S>

  type CorruptSheetQuarantineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CorruptSheetQuarantineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CorruptSheetQuarantineCountAggregateInputType | true
    }

  export interface CorruptSheetQuarantineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CorruptSheetQuarantine'], meta: { name: 'CorruptSheetQuarantine' } }
    /**
     * Find zero or one CorruptSheetQuarantine that matches the filter.
     * @param {CorruptSheetQuarantineFindUniqueArgs} args - Arguments to find a CorruptSheetQuarantine
     * @example
     * // Get one CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CorruptSheetQuarantineFindUniqueArgs>(args: SelectSubset<T, CorruptSheetQuarantineFindUniqueArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CorruptSheetQuarantine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CorruptSheetQuarantineFindUniqueOrThrowArgs} args - Arguments to find a CorruptSheetQuarantine
     * @example
     * // Get one CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CorruptSheetQuarantineFindUniqueOrThrowArgs>(args: SelectSubset<T, CorruptSheetQuarantineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CorruptSheetQuarantine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineFindFirstArgs} args - Arguments to find a CorruptSheetQuarantine
     * @example
     * // Get one CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CorruptSheetQuarantineFindFirstArgs>(args?: SelectSubset<T, CorruptSheetQuarantineFindFirstArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CorruptSheetQuarantine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineFindFirstOrThrowArgs} args - Arguments to find a CorruptSheetQuarantine
     * @example
     * // Get one CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CorruptSheetQuarantineFindFirstOrThrowArgs>(args?: SelectSubset<T, CorruptSheetQuarantineFindFirstOrThrowArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CorruptSheetQuarantines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CorruptSheetQuarantines
     * const corruptSheetQuarantines = await prisma.corruptSheetQuarantine.findMany()
     * 
     * // Get first 10 CorruptSheetQuarantines
     * const corruptSheetQuarantines = await prisma.corruptSheetQuarantine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const corruptSheetQuarantineWithIdOnly = await prisma.corruptSheetQuarantine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CorruptSheetQuarantineFindManyArgs>(args?: SelectSubset<T, CorruptSheetQuarantineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CorruptSheetQuarantine.
     * @param {CorruptSheetQuarantineCreateArgs} args - Arguments to create a CorruptSheetQuarantine.
     * @example
     * // Create one CorruptSheetQuarantine
     * const CorruptSheetQuarantine = await prisma.corruptSheetQuarantine.create({
     *   data: {
     *     // ... data to create a CorruptSheetQuarantine
     *   }
     * })
     * 
     */
    create<T extends CorruptSheetQuarantineCreateArgs>(args: SelectSubset<T, CorruptSheetQuarantineCreateArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CorruptSheetQuarantines.
     * @param {CorruptSheetQuarantineCreateManyArgs} args - Arguments to create many CorruptSheetQuarantines.
     * @example
     * // Create many CorruptSheetQuarantines
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CorruptSheetQuarantineCreateManyArgs>(args?: SelectSubset<T, CorruptSheetQuarantineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CorruptSheetQuarantines and returns the data saved in the database.
     * @param {CorruptSheetQuarantineCreateManyAndReturnArgs} args - Arguments to create many CorruptSheetQuarantines.
     * @example
     * // Create many CorruptSheetQuarantines
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CorruptSheetQuarantines and only return the `id`
     * const corruptSheetQuarantineWithIdOnly = await prisma.corruptSheetQuarantine.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CorruptSheetQuarantineCreateManyAndReturnArgs>(args?: SelectSubset<T, CorruptSheetQuarantineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CorruptSheetQuarantine.
     * @param {CorruptSheetQuarantineDeleteArgs} args - Arguments to delete one CorruptSheetQuarantine.
     * @example
     * // Delete one CorruptSheetQuarantine
     * const CorruptSheetQuarantine = await prisma.corruptSheetQuarantine.delete({
     *   where: {
     *     // ... filter to delete one CorruptSheetQuarantine
     *   }
     * })
     * 
     */
    delete<T extends CorruptSheetQuarantineDeleteArgs>(args: SelectSubset<T, CorruptSheetQuarantineDeleteArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CorruptSheetQuarantine.
     * @param {CorruptSheetQuarantineUpdateArgs} args - Arguments to update one CorruptSheetQuarantine.
     * @example
     * // Update one CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CorruptSheetQuarantineUpdateArgs>(args: SelectSubset<T, CorruptSheetQuarantineUpdateArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CorruptSheetQuarantines.
     * @param {CorruptSheetQuarantineDeleteManyArgs} args - Arguments to filter CorruptSheetQuarantines to delete.
     * @example
     * // Delete a few CorruptSheetQuarantines
     * const { count } = await prisma.corruptSheetQuarantine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CorruptSheetQuarantineDeleteManyArgs>(args?: SelectSubset<T, CorruptSheetQuarantineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CorruptSheetQuarantines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CorruptSheetQuarantines
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CorruptSheetQuarantineUpdateManyArgs>(args: SelectSubset<T, CorruptSheetQuarantineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CorruptSheetQuarantines and returns the data updated in the database.
     * @param {CorruptSheetQuarantineUpdateManyAndReturnArgs} args - Arguments to update many CorruptSheetQuarantines.
     * @example
     * // Update many CorruptSheetQuarantines
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CorruptSheetQuarantines and only return the `id`
     * const corruptSheetQuarantineWithIdOnly = await prisma.corruptSheetQuarantine.updateManyAndReturn({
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
    updateManyAndReturn<T extends CorruptSheetQuarantineUpdateManyAndReturnArgs>(args: SelectSubset<T, CorruptSheetQuarantineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CorruptSheetQuarantine.
     * @param {CorruptSheetQuarantineUpsertArgs} args - Arguments to update or create a CorruptSheetQuarantine.
     * @example
     * // Update or create a CorruptSheetQuarantine
     * const corruptSheetQuarantine = await prisma.corruptSheetQuarantine.upsert({
     *   create: {
     *     // ... data to create a CorruptSheetQuarantine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CorruptSheetQuarantine we want to update
     *   }
     * })
     */
    upsert<T extends CorruptSheetQuarantineUpsertArgs>(args: SelectSubset<T, CorruptSheetQuarantineUpsertArgs<ExtArgs>>): Prisma__CorruptSheetQuarantineClient<$Result.GetResult<Prisma.$CorruptSheetQuarantinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CorruptSheetQuarantines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineCountArgs} args - Arguments to filter CorruptSheetQuarantines to count.
     * @example
     * // Count the number of CorruptSheetQuarantines
     * const count = await prisma.corruptSheetQuarantine.count({
     *   where: {
     *     // ... the filter for the CorruptSheetQuarantines we want to count
     *   }
     * })
    **/
    count<T extends CorruptSheetQuarantineCountArgs>(
      args?: Subset<T, CorruptSheetQuarantineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CorruptSheetQuarantineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CorruptSheetQuarantine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CorruptSheetQuarantineAggregateArgs>(args: Subset<T, CorruptSheetQuarantineAggregateArgs>): Prisma.PrismaPromise<GetCorruptSheetQuarantineAggregateType<T>>

    /**
     * Group by CorruptSheetQuarantine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CorruptSheetQuarantineGroupByArgs} args - Group by arguments.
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
      T extends CorruptSheetQuarantineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CorruptSheetQuarantineGroupByArgs['orderBy'] }
        : { orderBy?: CorruptSheetQuarantineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CorruptSheetQuarantineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCorruptSheetQuarantineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CorruptSheetQuarantine model
   */
  readonly fields: CorruptSheetQuarantineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CorruptSheetQuarantine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CorruptSheetQuarantineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the CorruptSheetQuarantine model
   */
  interface CorruptSheetQuarantineFieldRefs {
    readonly id: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly hubId: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly batchId: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly objectKey: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly errorReason: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly resolved: FieldRef<"CorruptSheetQuarantine", 'Boolean'>
    readonly operatorId: FieldRef<"CorruptSheetQuarantine", 'String'>
    readonly resolvedAt: FieldRef<"CorruptSheetQuarantine", 'DateTime'>
    readonly createdAt: FieldRef<"CorruptSheetQuarantine", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CorruptSheetQuarantine findUnique
   */
  export type CorruptSheetQuarantineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter, which CorruptSheetQuarantine to fetch.
     */
    where: CorruptSheetQuarantineWhereUniqueInput
  }

  /**
   * CorruptSheetQuarantine findUniqueOrThrow
   */
  export type CorruptSheetQuarantineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter, which CorruptSheetQuarantine to fetch.
     */
    where: CorruptSheetQuarantineWhereUniqueInput
  }

  /**
   * CorruptSheetQuarantine findFirst
   */
  export type CorruptSheetQuarantineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter, which CorruptSheetQuarantine to fetch.
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CorruptSheetQuarantines to fetch.
     */
    orderBy?: CorruptSheetQuarantineOrderByWithRelationInput | CorruptSheetQuarantineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CorruptSheetQuarantines.
     */
    cursor?: CorruptSheetQuarantineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CorruptSheetQuarantines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CorruptSheetQuarantines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CorruptSheetQuarantines.
     */
    distinct?: CorruptSheetQuarantineScalarFieldEnum | CorruptSheetQuarantineScalarFieldEnum[]
  }

  /**
   * CorruptSheetQuarantine findFirstOrThrow
   */
  export type CorruptSheetQuarantineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter, which CorruptSheetQuarantine to fetch.
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CorruptSheetQuarantines to fetch.
     */
    orderBy?: CorruptSheetQuarantineOrderByWithRelationInput | CorruptSheetQuarantineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CorruptSheetQuarantines.
     */
    cursor?: CorruptSheetQuarantineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CorruptSheetQuarantines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CorruptSheetQuarantines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CorruptSheetQuarantines.
     */
    distinct?: CorruptSheetQuarantineScalarFieldEnum | CorruptSheetQuarantineScalarFieldEnum[]
  }

  /**
   * CorruptSheetQuarantine findMany
   */
  export type CorruptSheetQuarantineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter, which CorruptSheetQuarantines to fetch.
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CorruptSheetQuarantines to fetch.
     */
    orderBy?: CorruptSheetQuarantineOrderByWithRelationInput | CorruptSheetQuarantineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CorruptSheetQuarantines.
     */
    cursor?: CorruptSheetQuarantineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CorruptSheetQuarantines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CorruptSheetQuarantines.
     */
    skip?: number
    distinct?: CorruptSheetQuarantineScalarFieldEnum | CorruptSheetQuarantineScalarFieldEnum[]
  }

  /**
   * CorruptSheetQuarantine create
   */
  export type CorruptSheetQuarantineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * The data needed to create a CorruptSheetQuarantine.
     */
    data: XOR<CorruptSheetQuarantineCreateInput, CorruptSheetQuarantineUncheckedCreateInput>
  }

  /**
   * CorruptSheetQuarantine createMany
   */
  export type CorruptSheetQuarantineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CorruptSheetQuarantines.
     */
    data: CorruptSheetQuarantineCreateManyInput | CorruptSheetQuarantineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CorruptSheetQuarantine createManyAndReturn
   */
  export type CorruptSheetQuarantineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * The data used to create many CorruptSheetQuarantines.
     */
    data: CorruptSheetQuarantineCreateManyInput | CorruptSheetQuarantineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CorruptSheetQuarantine update
   */
  export type CorruptSheetQuarantineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * The data needed to update a CorruptSheetQuarantine.
     */
    data: XOR<CorruptSheetQuarantineUpdateInput, CorruptSheetQuarantineUncheckedUpdateInput>
    /**
     * Choose, which CorruptSheetQuarantine to update.
     */
    where: CorruptSheetQuarantineWhereUniqueInput
  }

  /**
   * CorruptSheetQuarantine updateMany
   */
  export type CorruptSheetQuarantineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CorruptSheetQuarantines.
     */
    data: XOR<CorruptSheetQuarantineUpdateManyMutationInput, CorruptSheetQuarantineUncheckedUpdateManyInput>
    /**
     * Filter which CorruptSheetQuarantines to update
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * Limit how many CorruptSheetQuarantines to update.
     */
    limit?: number
  }

  /**
   * CorruptSheetQuarantine updateManyAndReturn
   */
  export type CorruptSheetQuarantineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * The data used to update CorruptSheetQuarantines.
     */
    data: XOR<CorruptSheetQuarantineUpdateManyMutationInput, CorruptSheetQuarantineUncheckedUpdateManyInput>
    /**
     * Filter which CorruptSheetQuarantines to update
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * Limit how many CorruptSheetQuarantines to update.
     */
    limit?: number
  }

  /**
   * CorruptSheetQuarantine upsert
   */
  export type CorruptSheetQuarantineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * The filter to search for the CorruptSheetQuarantine to update in case it exists.
     */
    where: CorruptSheetQuarantineWhereUniqueInput
    /**
     * In case the CorruptSheetQuarantine found by the `where` argument doesn't exist, create a new CorruptSheetQuarantine with this data.
     */
    create: XOR<CorruptSheetQuarantineCreateInput, CorruptSheetQuarantineUncheckedCreateInput>
    /**
     * In case the CorruptSheetQuarantine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CorruptSheetQuarantineUpdateInput, CorruptSheetQuarantineUncheckedUpdateInput>
  }

  /**
   * CorruptSheetQuarantine delete
   */
  export type CorruptSheetQuarantineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
    /**
     * Filter which CorruptSheetQuarantine to delete.
     */
    where: CorruptSheetQuarantineWhereUniqueInput
  }

  /**
   * CorruptSheetQuarantine deleteMany
   */
  export type CorruptSheetQuarantineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CorruptSheetQuarantines to delete
     */
    where?: CorruptSheetQuarantineWhereInput
    /**
     * Limit how many CorruptSheetQuarantines to delete.
     */
    limit?: number
  }

  /**
   * CorruptSheetQuarantine without action
   */
  export type CorruptSheetQuarantineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CorruptSheetQuarantine
     */
    select?: CorruptSheetQuarantineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CorruptSheetQuarantine
     */
    omit?: CorruptSheetQuarantineOmit<ExtArgs> | null
  }


  /**
   * Model AttendanceRecord
   */

  export type AggregateAttendanceRecord = {
    _count: AttendanceRecordCountAggregateOutputType | null
    _avg: AttendanceRecordAvgAggregateOutputType | null
    _sum: AttendanceRecordSumAggregateOutputType | null
    _min: AttendanceRecordMinAggregateOutputType | null
    _max: AttendanceRecordMaxAggregateOutputType | null
  }

  export type AttendanceRecordAvgAggregateOutputType = {
    shiftId: number | null
  }

  export type AttendanceRecordSumAggregateOutputType = {
    shiftId: number | null
  }

  export type AttendanceRecordMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    centreId: string | null
    status: $Enums.AttendanceStatus | null
    markedAt: Date | null
    syncedAt: Date | null
  }

  export type AttendanceRecordMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    centreId: string | null
    status: $Enums.AttendanceStatus | null
    markedAt: Date | null
    syncedAt: Date | null
  }

  export type AttendanceRecordCountAggregateOutputType = {
    id: number
    applicantId: number
    shiftId: number
    centreId: number
    status: number
    markedAt: number
    syncedAt: number
    _all: number
  }


  export type AttendanceRecordAvgAggregateInputType = {
    shiftId?: true
  }

  export type AttendanceRecordSumAggregateInputType = {
    shiftId?: true
  }

  export type AttendanceRecordMinAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    centreId?: true
    status?: true
    markedAt?: true
    syncedAt?: true
  }

  export type AttendanceRecordMaxAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    centreId?: true
    status?: true
    markedAt?: true
    syncedAt?: true
  }

  export type AttendanceRecordCountAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    centreId?: true
    status?: true
    markedAt?: true
    syncedAt?: true
    _all?: true
  }

  export type AttendanceRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AttendanceRecord to aggregate.
     */
    where?: AttendanceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AttendanceRecords to fetch.
     */
    orderBy?: AttendanceRecordOrderByWithRelationInput | AttendanceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AttendanceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AttendanceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AttendanceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AttendanceRecords
    **/
    _count?: true | AttendanceRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AttendanceRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AttendanceRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AttendanceRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AttendanceRecordMaxAggregateInputType
  }

  export type GetAttendanceRecordAggregateType<T extends AttendanceRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateAttendanceRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttendanceRecord[P]>
      : GetScalarType<T[P], AggregateAttendanceRecord[P]>
  }




  export type AttendanceRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceRecordWhereInput
    orderBy?: AttendanceRecordOrderByWithAggregationInput | AttendanceRecordOrderByWithAggregationInput[]
    by: AttendanceRecordScalarFieldEnum[] | AttendanceRecordScalarFieldEnum
    having?: AttendanceRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AttendanceRecordCountAggregateInputType | true
    _avg?: AttendanceRecordAvgAggregateInputType
    _sum?: AttendanceRecordSumAggregateInputType
    _min?: AttendanceRecordMinAggregateInputType
    _max?: AttendanceRecordMaxAggregateInputType
  }

  export type AttendanceRecordGroupByOutputType = {
    id: string
    applicantId: string
    shiftId: number
    centreId: string
    status: $Enums.AttendanceStatus
    markedAt: Date
    syncedAt: Date
    _count: AttendanceRecordCountAggregateOutputType | null
    _avg: AttendanceRecordAvgAggregateOutputType | null
    _sum: AttendanceRecordSumAggregateOutputType | null
    _min: AttendanceRecordMinAggregateOutputType | null
    _max: AttendanceRecordMaxAggregateOutputType | null
  }

  type GetAttendanceRecordGroupByPayload<T extends AttendanceRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AttendanceRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AttendanceRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AttendanceRecordGroupByOutputType[P]>
            : GetScalarType<T[P], AttendanceRecordGroupByOutputType[P]>
        }
      >
    >


  export type AttendanceRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    centreId?: boolean
    status?: boolean
    markedAt?: boolean
    syncedAt?: boolean
  }, ExtArgs["result"]["attendanceRecord"]>

  export type AttendanceRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    centreId?: boolean
    status?: boolean
    markedAt?: boolean
    syncedAt?: boolean
  }, ExtArgs["result"]["attendanceRecord"]>

  export type AttendanceRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    centreId?: boolean
    status?: boolean
    markedAt?: boolean
    syncedAt?: boolean
  }, ExtArgs["result"]["attendanceRecord"]>

  export type AttendanceRecordSelectScalar = {
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    centreId?: boolean
    status?: boolean
    markedAt?: boolean
    syncedAt?: boolean
  }

  export type AttendanceRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "shiftId" | "centreId" | "status" | "markedAt" | "syncedAt", ExtArgs["result"]["attendanceRecord"]>

  export type $AttendanceRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AttendanceRecord"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      shiftId: number
      centreId: string
      status: $Enums.AttendanceStatus
      markedAt: Date
      syncedAt: Date
    }, ExtArgs["result"]["attendanceRecord"]>
    composites: {}
  }

  type AttendanceRecordGetPayload<S extends boolean | null | undefined | AttendanceRecordDefaultArgs> = $Result.GetResult<Prisma.$AttendanceRecordPayload, S>

  type AttendanceRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AttendanceRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AttendanceRecordCountAggregateInputType | true
    }

  export interface AttendanceRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AttendanceRecord'], meta: { name: 'AttendanceRecord' } }
    /**
     * Find zero or one AttendanceRecord that matches the filter.
     * @param {AttendanceRecordFindUniqueArgs} args - Arguments to find a AttendanceRecord
     * @example
     * // Get one AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AttendanceRecordFindUniqueArgs>(args: SelectSubset<T, AttendanceRecordFindUniqueArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AttendanceRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AttendanceRecordFindUniqueOrThrowArgs} args - Arguments to find a AttendanceRecord
     * @example
     * // Get one AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AttendanceRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, AttendanceRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AttendanceRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordFindFirstArgs} args - Arguments to find a AttendanceRecord
     * @example
     * // Get one AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AttendanceRecordFindFirstArgs>(args?: SelectSubset<T, AttendanceRecordFindFirstArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AttendanceRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordFindFirstOrThrowArgs} args - Arguments to find a AttendanceRecord
     * @example
     * // Get one AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AttendanceRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, AttendanceRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AttendanceRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AttendanceRecords
     * const attendanceRecords = await prisma.attendanceRecord.findMany()
     * 
     * // Get first 10 AttendanceRecords
     * const attendanceRecords = await prisma.attendanceRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attendanceRecordWithIdOnly = await prisma.attendanceRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AttendanceRecordFindManyArgs>(args?: SelectSubset<T, AttendanceRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AttendanceRecord.
     * @param {AttendanceRecordCreateArgs} args - Arguments to create a AttendanceRecord.
     * @example
     * // Create one AttendanceRecord
     * const AttendanceRecord = await prisma.attendanceRecord.create({
     *   data: {
     *     // ... data to create a AttendanceRecord
     *   }
     * })
     * 
     */
    create<T extends AttendanceRecordCreateArgs>(args: SelectSubset<T, AttendanceRecordCreateArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AttendanceRecords.
     * @param {AttendanceRecordCreateManyArgs} args - Arguments to create many AttendanceRecords.
     * @example
     * // Create many AttendanceRecords
     * const attendanceRecord = await prisma.attendanceRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AttendanceRecordCreateManyArgs>(args?: SelectSubset<T, AttendanceRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AttendanceRecords and returns the data saved in the database.
     * @param {AttendanceRecordCreateManyAndReturnArgs} args - Arguments to create many AttendanceRecords.
     * @example
     * // Create many AttendanceRecords
     * const attendanceRecord = await prisma.attendanceRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AttendanceRecords and only return the `id`
     * const attendanceRecordWithIdOnly = await prisma.attendanceRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AttendanceRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, AttendanceRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AttendanceRecord.
     * @param {AttendanceRecordDeleteArgs} args - Arguments to delete one AttendanceRecord.
     * @example
     * // Delete one AttendanceRecord
     * const AttendanceRecord = await prisma.attendanceRecord.delete({
     *   where: {
     *     // ... filter to delete one AttendanceRecord
     *   }
     * })
     * 
     */
    delete<T extends AttendanceRecordDeleteArgs>(args: SelectSubset<T, AttendanceRecordDeleteArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AttendanceRecord.
     * @param {AttendanceRecordUpdateArgs} args - Arguments to update one AttendanceRecord.
     * @example
     * // Update one AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AttendanceRecordUpdateArgs>(args: SelectSubset<T, AttendanceRecordUpdateArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AttendanceRecords.
     * @param {AttendanceRecordDeleteManyArgs} args - Arguments to filter AttendanceRecords to delete.
     * @example
     * // Delete a few AttendanceRecords
     * const { count } = await prisma.attendanceRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AttendanceRecordDeleteManyArgs>(args?: SelectSubset<T, AttendanceRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AttendanceRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AttendanceRecords
     * const attendanceRecord = await prisma.attendanceRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AttendanceRecordUpdateManyArgs>(args: SelectSubset<T, AttendanceRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AttendanceRecords and returns the data updated in the database.
     * @param {AttendanceRecordUpdateManyAndReturnArgs} args - Arguments to update many AttendanceRecords.
     * @example
     * // Update many AttendanceRecords
     * const attendanceRecord = await prisma.attendanceRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AttendanceRecords and only return the `id`
     * const attendanceRecordWithIdOnly = await prisma.attendanceRecord.updateManyAndReturn({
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
    updateManyAndReturn<T extends AttendanceRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, AttendanceRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AttendanceRecord.
     * @param {AttendanceRecordUpsertArgs} args - Arguments to update or create a AttendanceRecord.
     * @example
     * // Update or create a AttendanceRecord
     * const attendanceRecord = await prisma.attendanceRecord.upsert({
     *   create: {
     *     // ... data to create a AttendanceRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AttendanceRecord we want to update
     *   }
     * })
     */
    upsert<T extends AttendanceRecordUpsertArgs>(args: SelectSubset<T, AttendanceRecordUpsertArgs<ExtArgs>>): Prisma__AttendanceRecordClient<$Result.GetResult<Prisma.$AttendanceRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AttendanceRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordCountArgs} args - Arguments to filter AttendanceRecords to count.
     * @example
     * // Count the number of AttendanceRecords
     * const count = await prisma.attendanceRecord.count({
     *   where: {
     *     // ... the filter for the AttendanceRecords we want to count
     *   }
     * })
    **/
    count<T extends AttendanceRecordCountArgs>(
      args?: Subset<T, AttendanceRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AttendanceRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AttendanceRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AttendanceRecordAggregateArgs>(args: Subset<T, AttendanceRecordAggregateArgs>): Prisma.PrismaPromise<GetAttendanceRecordAggregateType<T>>

    /**
     * Group by AttendanceRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceRecordGroupByArgs} args - Group by arguments.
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
      T extends AttendanceRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AttendanceRecordGroupByArgs['orderBy'] }
        : { orderBy?: AttendanceRecordGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AttendanceRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendanceRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AttendanceRecord model
   */
  readonly fields: AttendanceRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AttendanceRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AttendanceRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AttendanceRecord model
   */
  interface AttendanceRecordFieldRefs {
    readonly id: FieldRef<"AttendanceRecord", 'String'>
    readonly applicantId: FieldRef<"AttendanceRecord", 'String'>
    readonly shiftId: FieldRef<"AttendanceRecord", 'Int'>
    readonly centreId: FieldRef<"AttendanceRecord", 'String'>
    readonly status: FieldRef<"AttendanceRecord", 'AttendanceStatus'>
    readonly markedAt: FieldRef<"AttendanceRecord", 'DateTime'>
    readonly syncedAt: FieldRef<"AttendanceRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AttendanceRecord findUnique
   */
  export type AttendanceRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter, which AttendanceRecord to fetch.
     */
    where: AttendanceRecordWhereUniqueInput
  }

  /**
   * AttendanceRecord findUniqueOrThrow
   */
  export type AttendanceRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter, which AttendanceRecord to fetch.
     */
    where: AttendanceRecordWhereUniqueInput
  }

  /**
   * AttendanceRecord findFirst
   */
  export type AttendanceRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter, which AttendanceRecord to fetch.
     */
    where?: AttendanceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AttendanceRecords to fetch.
     */
    orderBy?: AttendanceRecordOrderByWithRelationInput | AttendanceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AttendanceRecords.
     */
    cursor?: AttendanceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AttendanceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AttendanceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AttendanceRecords.
     */
    distinct?: AttendanceRecordScalarFieldEnum | AttendanceRecordScalarFieldEnum[]
  }

  /**
   * AttendanceRecord findFirstOrThrow
   */
  export type AttendanceRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter, which AttendanceRecord to fetch.
     */
    where?: AttendanceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AttendanceRecords to fetch.
     */
    orderBy?: AttendanceRecordOrderByWithRelationInput | AttendanceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AttendanceRecords.
     */
    cursor?: AttendanceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AttendanceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AttendanceRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AttendanceRecords.
     */
    distinct?: AttendanceRecordScalarFieldEnum | AttendanceRecordScalarFieldEnum[]
  }

  /**
   * AttendanceRecord findMany
   */
  export type AttendanceRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter, which AttendanceRecords to fetch.
     */
    where?: AttendanceRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AttendanceRecords to fetch.
     */
    orderBy?: AttendanceRecordOrderByWithRelationInput | AttendanceRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AttendanceRecords.
     */
    cursor?: AttendanceRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AttendanceRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AttendanceRecords.
     */
    skip?: number
    distinct?: AttendanceRecordScalarFieldEnum | AttendanceRecordScalarFieldEnum[]
  }

  /**
   * AttendanceRecord create
   */
  export type AttendanceRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * The data needed to create a AttendanceRecord.
     */
    data: XOR<AttendanceRecordCreateInput, AttendanceRecordUncheckedCreateInput>
  }

  /**
   * AttendanceRecord createMany
   */
  export type AttendanceRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AttendanceRecords.
     */
    data: AttendanceRecordCreateManyInput | AttendanceRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AttendanceRecord createManyAndReturn
   */
  export type AttendanceRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * The data used to create many AttendanceRecords.
     */
    data: AttendanceRecordCreateManyInput | AttendanceRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AttendanceRecord update
   */
  export type AttendanceRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * The data needed to update a AttendanceRecord.
     */
    data: XOR<AttendanceRecordUpdateInput, AttendanceRecordUncheckedUpdateInput>
    /**
     * Choose, which AttendanceRecord to update.
     */
    where: AttendanceRecordWhereUniqueInput
  }

  /**
   * AttendanceRecord updateMany
   */
  export type AttendanceRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AttendanceRecords.
     */
    data: XOR<AttendanceRecordUpdateManyMutationInput, AttendanceRecordUncheckedUpdateManyInput>
    /**
     * Filter which AttendanceRecords to update
     */
    where?: AttendanceRecordWhereInput
    /**
     * Limit how many AttendanceRecords to update.
     */
    limit?: number
  }

  /**
   * AttendanceRecord updateManyAndReturn
   */
  export type AttendanceRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * The data used to update AttendanceRecords.
     */
    data: XOR<AttendanceRecordUpdateManyMutationInput, AttendanceRecordUncheckedUpdateManyInput>
    /**
     * Filter which AttendanceRecords to update
     */
    where?: AttendanceRecordWhereInput
    /**
     * Limit how many AttendanceRecords to update.
     */
    limit?: number
  }

  /**
   * AttendanceRecord upsert
   */
  export type AttendanceRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * The filter to search for the AttendanceRecord to update in case it exists.
     */
    where: AttendanceRecordWhereUniqueInput
    /**
     * In case the AttendanceRecord found by the `where` argument doesn't exist, create a new AttendanceRecord with this data.
     */
    create: XOR<AttendanceRecordCreateInput, AttendanceRecordUncheckedCreateInput>
    /**
     * In case the AttendanceRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AttendanceRecordUpdateInput, AttendanceRecordUncheckedUpdateInput>
  }

  /**
   * AttendanceRecord delete
   */
  export type AttendanceRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
    /**
     * Filter which AttendanceRecord to delete.
     */
    where: AttendanceRecordWhereUniqueInput
  }

  /**
   * AttendanceRecord deleteMany
   */
  export type AttendanceRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AttendanceRecords to delete
     */
    where?: AttendanceRecordWhereInput
    /**
     * Limit how many AttendanceRecords to delete.
     */
    limit?: number
  }

  /**
   * AttendanceRecord without action
   */
  export type AttendanceRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttendanceRecord
     */
    select?: AttendanceRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AttendanceRecord
     */
    omit?: AttendanceRecordOmit<ExtArgs> | null
  }


  /**
   * Model AnswerKeyVersion
   */

  export type AggregateAnswerKeyVersion = {
    _count: AnswerKeyVersionCountAggregateOutputType | null
    _avg: AnswerKeyVersionAvgAggregateOutputType | null
    _sum: AnswerKeyVersionSumAggregateOutputType | null
    _min: AnswerKeyVersionMinAggregateOutputType | null
    _max: AnswerKeyVersionMaxAggregateOutputType | null
  }

  export type AnswerKeyVersionAvgAggregateOutputType = {
    shiftId: number | null
    versionNo: number | null
  }

  export type AnswerKeyVersionSumAggregateOutputType = {
    shiftId: number | null
    versionNo: number | null
  }

  export type AnswerKeyVersionMinAggregateOutputType = {
    id: string | null
    shiftId: number | null
    versionNo: number | null
    stage: $Enums.AnswerKeyStage | null
    publishedAt: Date | null
  }

  export type AnswerKeyVersionMaxAggregateOutputType = {
    id: string | null
    shiftId: number | null
    versionNo: number | null
    stage: $Enums.AnswerKeyStage | null
    publishedAt: Date | null
  }

  export type AnswerKeyVersionCountAggregateOutputType = {
    id: number
    shiftId: number
    versionNo: number
    stage: number
    keyItems: number
    publishedAt: number
    _all: number
  }


  export type AnswerKeyVersionAvgAggregateInputType = {
    shiftId?: true
    versionNo?: true
  }

  export type AnswerKeyVersionSumAggregateInputType = {
    shiftId?: true
    versionNo?: true
  }

  export type AnswerKeyVersionMinAggregateInputType = {
    id?: true
    shiftId?: true
    versionNo?: true
    stage?: true
    publishedAt?: true
  }

  export type AnswerKeyVersionMaxAggregateInputType = {
    id?: true
    shiftId?: true
    versionNo?: true
    stage?: true
    publishedAt?: true
  }

  export type AnswerKeyVersionCountAggregateInputType = {
    id?: true
    shiftId?: true
    versionNo?: true
    stage?: true
    keyItems?: true
    publishedAt?: true
    _all?: true
  }

  export type AnswerKeyVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerKeyVersion to aggregate.
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerKeyVersions to fetch.
     */
    orderBy?: AnswerKeyVersionOrderByWithRelationInput | AnswerKeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnswerKeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerKeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerKeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnswerKeyVersions
    **/
    _count?: true | AnswerKeyVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnswerKeyVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnswerKeyVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnswerKeyVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnswerKeyVersionMaxAggregateInputType
  }

  export type GetAnswerKeyVersionAggregateType<T extends AnswerKeyVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateAnswerKeyVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnswerKeyVersion[P]>
      : GetScalarType<T[P], AggregateAnswerKeyVersion[P]>
  }




  export type AnswerKeyVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerKeyVersionWhereInput
    orderBy?: AnswerKeyVersionOrderByWithAggregationInput | AnswerKeyVersionOrderByWithAggregationInput[]
    by: AnswerKeyVersionScalarFieldEnum[] | AnswerKeyVersionScalarFieldEnum
    having?: AnswerKeyVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnswerKeyVersionCountAggregateInputType | true
    _avg?: AnswerKeyVersionAvgAggregateInputType
    _sum?: AnswerKeyVersionSumAggregateInputType
    _min?: AnswerKeyVersionMinAggregateInputType
    _max?: AnswerKeyVersionMaxAggregateInputType
  }

  export type AnswerKeyVersionGroupByOutputType = {
    id: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonValue
    publishedAt: Date
    _count: AnswerKeyVersionCountAggregateOutputType | null
    _avg: AnswerKeyVersionAvgAggregateOutputType | null
    _sum: AnswerKeyVersionSumAggregateOutputType | null
    _min: AnswerKeyVersionMinAggregateOutputType | null
    _max: AnswerKeyVersionMaxAggregateOutputType | null
  }

  type GetAnswerKeyVersionGroupByPayload<T extends AnswerKeyVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnswerKeyVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnswerKeyVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnswerKeyVersionGroupByOutputType[P]>
            : GetScalarType<T[P], AnswerKeyVersionGroupByOutputType[P]>
        }
      >
    >


  export type AnswerKeyVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shiftId?: boolean
    versionNo?: boolean
    stage?: boolean
    keyItems?: boolean
    publishedAt?: boolean
    evaluations?: boolean | AnswerKeyVersion$evaluationsArgs<ExtArgs>
    _count?: boolean | AnswerKeyVersionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerKeyVersion"]>

  export type AnswerKeyVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shiftId?: boolean
    versionNo?: boolean
    stage?: boolean
    keyItems?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["answerKeyVersion"]>

  export type AnswerKeyVersionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shiftId?: boolean
    versionNo?: boolean
    stage?: boolean
    keyItems?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["answerKeyVersion"]>

  export type AnswerKeyVersionSelectScalar = {
    id?: boolean
    shiftId?: boolean
    versionNo?: boolean
    stage?: boolean
    keyItems?: boolean
    publishedAt?: boolean
  }

  export type AnswerKeyVersionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shiftId" | "versionNo" | "stage" | "keyItems" | "publishedAt", ExtArgs["result"]["answerKeyVersion"]>
  export type AnswerKeyVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | AnswerKeyVersion$evaluationsArgs<ExtArgs>
    _count?: boolean | AnswerKeyVersionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnswerKeyVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AnswerKeyVersionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AnswerKeyVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnswerKeyVersion"
    objects: {
      evaluations: Prisma.$SheetEvaluationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shiftId: number
      versionNo: number
      stage: $Enums.AnswerKeyStage
      keyItems: Prisma.JsonValue
      publishedAt: Date
    }, ExtArgs["result"]["answerKeyVersion"]>
    composites: {}
  }

  type AnswerKeyVersionGetPayload<S extends boolean | null | undefined | AnswerKeyVersionDefaultArgs> = $Result.GetResult<Prisma.$AnswerKeyVersionPayload, S>

  type AnswerKeyVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnswerKeyVersionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnswerKeyVersionCountAggregateInputType | true
    }

  export interface AnswerKeyVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnswerKeyVersion'], meta: { name: 'AnswerKeyVersion' } }
    /**
     * Find zero or one AnswerKeyVersion that matches the filter.
     * @param {AnswerKeyVersionFindUniqueArgs} args - Arguments to find a AnswerKeyVersion
     * @example
     * // Get one AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnswerKeyVersionFindUniqueArgs>(args: SelectSubset<T, AnswerKeyVersionFindUniqueArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnswerKeyVersion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnswerKeyVersionFindUniqueOrThrowArgs} args - Arguments to find a AnswerKeyVersion
     * @example
     * // Get one AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnswerKeyVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, AnswerKeyVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerKeyVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionFindFirstArgs} args - Arguments to find a AnswerKeyVersion
     * @example
     * // Get one AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnswerKeyVersionFindFirstArgs>(args?: SelectSubset<T, AnswerKeyVersionFindFirstArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerKeyVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionFindFirstOrThrowArgs} args - Arguments to find a AnswerKeyVersion
     * @example
     * // Get one AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnswerKeyVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, AnswerKeyVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnswerKeyVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnswerKeyVersions
     * const answerKeyVersions = await prisma.answerKeyVersion.findMany()
     * 
     * // Get first 10 AnswerKeyVersions
     * const answerKeyVersions = await prisma.answerKeyVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const answerKeyVersionWithIdOnly = await prisma.answerKeyVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnswerKeyVersionFindManyArgs>(args?: SelectSubset<T, AnswerKeyVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnswerKeyVersion.
     * @param {AnswerKeyVersionCreateArgs} args - Arguments to create a AnswerKeyVersion.
     * @example
     * // Create one AnswerKeyVersion
     * const AnswerKeyVersion = await prisma.answerKeyVersion.create({
     *   data: {
     *     // ... data to create a AnswerKeyVersion
     *   }
     * })
     * 
     */
    create<T extends AnswerKeyVersionCreateArgs>(args: SelectSubset<T, AnswerKeyVersionCreateArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnswerKeyVersions.
     * @param {AnswerKeyVersionCreateManyArgs} args - Arguments to create many AnswerKeyVersions.
     * @example
     * // Create many AnswerKeyVersions
     * const answerKeyVersion = await prisma.answerKeyVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnswerKeyVersionCreateManyArgs>(args?: SelectSubset<T, AnswerKeyVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnswerKeyVersions and returns the data saved in the database.
     * @param {AnswerKeyVersionCreateManyAndReturnArgs} args - Arguments to create many AnswerKeyVersions.
     * @example
     * // Create many AnswerKeyVersions
     * const answerKeyVersion = await prisma.answerKeyVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnswerKeyVersions and only return the `id`
     * const answerKeyVersionWithIdOnly = await prisma.answerKeyVersion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnswerKeyVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, AnswerKeyVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnswerKeyVersion.
     * @param {AnswerKeyVersionDeleteArgs} args - Arguments to delete one AnswerKeyVersion.
     * @example
     * // Delete one AnswerKeyVersion
     * const AnswerKeyVersion = await prisma.answerKeyVersion.delete({
     *   where: {
     *     // ... filter to delete one AnswerKeyVersion
     *   }
     * })
     * 
     */
    delete<T extends AnswerKeyVersionDeleteArgs>(args: SelectSubset<T, AnswerKeyVersionDeleteArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnswerKeyVersion.
     * @param {AnswerKeyVersionUpdateArgs} args - Arguments to update one AnswerKeyVersion.
     * @example
     * // Update one AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnswerKeyVersionUpdateArgs>(args: SelectSubset<T, AnswerKeyVersionUpdateArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnswerKeyVersions.
     * @param {AnswerKeyVersionDeleteManyArgs} args - Arguments to filter AnswerKeyVersions to delete.
     * @example
     * // Delete a few AnswerKeyVersions
     * const { count } = await prisma.answerKeyVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnswerKeyVersionDeleteManyArgs>(args?: SelectSubset<T, AnswerKeyVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerKeyVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnswerKeyVersions
     * const answerKeyVersion = await prisma.answerKeyVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnswerKeyVersionUpdateManyArgs>(args: SelectSubset<T, AnswerKeyVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerKeyVersions and returns the data updated in the database.
     * @param {AnswerKeyVersionUpdateManyAndReturnArgs} args - Arguments to update many AnswerKeyVersions.
     * @example
     * // Update many AnswerKeyVersions
     * const answerKeyVersion = await prisma.answerKeyVersion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnswerKeyVersions and only return the `id`
     * const answerKeyVersionWithIdOnly = await prisma.answerKeyVersion.updateManyAndReturn({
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
    updateManyAndReturn<T extends AnswerKeyVersionUpdateManyAndReturnArgs>(args: SelectSubset<T, AnswerKeyVersionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnswerKeyVersion.
     * @param {AnswerKeyVersionUpsertArgs} args - Arguments to update or create a AnswerKeyVersion.
     * @example
     * // Update or create a AnswerKeyVersion
     * const answerKeyVersion = await prisma.answerKeyVersion.upsert({
     *   create: {
     *     // ... data to create a AnswerKeyVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnswerKeyVersion we want to update
     *   }
     * })
     */
    upsert<T extends AnswerKeyVersionUpsertArgs>(args: SelectSubset<T, AnswerKeyVersionUpsertArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnswerKeyVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionCountArgs} args - Arguments to filter AnswerKeyVersions to count.
     * @example
     * // Count the number of AnswerKeyVersions
     * const count = await prisma.answerKeyVersion.count({
     *   where: {
     *     // ... the filter for the AnswerKeyVersions we want to count
     *   }
     * })
    **/
    count<T extends AnswerKeyVersionCountArgs>(
      args?: Subset<T, AnswerKeyVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnswerKeyVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnswerKeyVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnswerKeyVersionAggregateArgs>(args: Subset<T, AnswerKeyVersionAggregateArgs>): Prisma.PrismaPromise<GetAnswerKeyVersionAggregateType<T>>

    /**
     * Group by AnswerKeyVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerKeyVersionGroupByArgs} args - Group by arguments.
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
      T extends AnswerKeyVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnswerKeyVersionGroupByArgs['orderBy'] }
        : { orderBy?: AnswerKeyVersionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AnswerKeyVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnswerKeyVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnswerKeyVersion model
   */
  readonly fields: AnswerKeyVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnswerKeyVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnswerKeyVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    evaluations<T extends AnswerKeyVersion$evaluationsArgs<ExtArgs> = {}>(args?: Subset<T, AnswerKeyVersion$evaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the AnswerKeyVersion model
   */
  interface AnswerKeyVersionFieldRefs {
    readonly id: FieldRef<"AnswerKeyVersion", 'String'>
    readonly shiftId: FieldRef<"AnswerKeyVersion", 'Int'>
    readonly versionNo: FieldRef<"AnswerKeyVersion", 'Int'>
    readonly stage: FieldRef<"AnswerKeyVersion", 'AnswerKeyStage'>
    readonly keyItems: FieldRef<"AnswerKeyVersion", 'Json'>
    readonly publishedAt: FieldRef<"AnswerKeyVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnswerKeyVersion findUnique
   */
  export type AnswerKeyVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which AnswerKeyVersion to fetch.
     */
    where: AnswerKeyVersionWhereUniqueInput
  }

  /**
   * AnswerKeyVersion findUniqueOrThrow
   */
  export type AnswerKeyVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which AnswerKeyVersion to fetch.
     */
    where: AnswerKeyVersionWhereUniqueInput
  }

  /**
   * AnswerKeyVersion findFirst
   */
  export type AnswerKeyVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which AnswerKeyVersion to fetch.
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerKeyVersions to fetch.
     */
    orderBy?: AnswerKeyVersionOrderByWithRelationInput | AnswerKeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerKeyVersions.
     */
    cursor?: AnswerKeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerKeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerKeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerKeyVersions.
     */
    distinct?: AnswerKeyVersionScalarFieldEnum | AnswerKeyVersionScalarFieldEnum[]
  }

  /**
   * AnswerKeyVersion findFirstOrThrow
   */
  export type AnswerKeyVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which AnswerKeyVersion to fetch.
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerKeyVersions to fetch.
     */
    orderBy?: AnswerKeyVersionOrderByWithRelationInput | AnswerKeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerKeyVersions.
     */
    cursor?: AnswerKeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerKeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerKeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerKeyVersions.
     */
    distinct?: AnswerKeyVersionScalarFieldEnum | AnswerKeyVersionScalarFieldEnum[]
  }

  /**
   * AnswerKeyVersion findMany
   */
  export type AnswerKeyVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which AnswerKeyVersions to fetch.
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerKeyVersions to fetch.
     */
    orderBy?: AnswerKeyVersionOrderByWithRelationInput | AnswerKeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnswerKeyVersions.
     */
    cursor?: AnswerKeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerKeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerKeyVersions.
     */
    skip?: number
    distinct?: AnswerKeyVersionScalarFieldEnum | AnswerKeyVersionScalarFieldEnum[]
  }

  /**
   * AnswerKeyVersion create
   */
  export type AnswerKeyVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a AnswerKeyVersion.
     */
    data: XOR<AnswerKeyVersionCreateInput, AnswerKeyVersionUncheckedCreateInput>
  }

  /**
   * AnswerKeyVersion createMany
   */
  export type AnswerKeyVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnswerKeyVersions.
     */
    data: AnswerKeyVersionCreateManyInput | AnswerKeyVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerKeyVersion createManyAndReturn
   */
  export type AnswerKeyVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * The data used to create many AnswerKeyVersions.
     */
    data: AnswerKeyVersionCreateManyInput | AnswerKeyVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerKeyVersion update
   */
  export type AnswerKeyVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a AnswerKeyVersion.
     */
    data: XOR<AnswerKeyVersionUpdateInput, AnswerKeyVersionUncheckedUpdateInput>
    /**
     * Choose, which AnswerKeyVersion to update.
     */
    where: AnswerKeyVersionWhereUniqueInput
  }

  /**
   * AnswerKeyVersion updateMany
   */
  export type AnswerKeyVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnswerKeyVersions.
     */
    data: XOR<AnswerKeyVersionUpdateManyMutationInput, AnswerKeyVersionUncheckedUpdateManyInput>
    /**
     * Filter which AnswerKeyVersions to update
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * Limit how many AnswerKeyVersions to update.
     */
    limit?: number
  }

  /**
   * AnswerKeyVersion updateManyAndReturn
   */
  export type AnswerKeyVersionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * The data used to update AnswerKeyVersions.
     */
    data: XOR<AnswerKeyVersionUpdateManyMutationInput, AnswerKeyVersionUncheckedUpdateManyInput>
    /**
     * Filter which AnswerKeyVersions to update
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * Limit how many AnswerKeyVersions to update.
     */
    limit?: number
  }

  /**
   * AnswerKeyVersion upsert
   */
  export type AnswerKeyVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the AnswerKeyVersion to update in case it exists.
     */
    where: AnswerKeyVersionWhereUniqueInput
    /**
     * In case the AnswerKeyVersion found by the `where` argument doesn't exist, create a new AnswerKeyVersion with this data.
     */
    create: XOR<AnswerKeyVersionCreateInput, AnswerKeyVersionUncheckedCreateInput>
    /**
     * In case the AnswerKeyVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnswerKeyVersionUpdateInput, AnswerKeyVersionUncheckedUpdateInput>
  }

  /**
   * AnswerKeyVersion delete
   */
  export type AnswerKeyVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
    /**
     * Filter which AnswerKeyVersion to delete.
     */
    where: AnswerKeyVersionWhereUniqueInput
  }

  /**
   * AnswerKeyVersion deleteMany
   */
  export type AnswerKeyVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerKeyVersions to delete
     */
    where?: AnswerKeyVersionWhereInput
    /**
     * Limit how many AnswerKeyVersions to delete.
     */
    limit?: number
  }

  /**
   * AnswerKeyVersion.evaluations
   */
  export type AnswerKeyVersion$evaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    where?: SheetEvaluationWhereInput
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    cursor?: SheetEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * AnswerKeyVersion without action
   */
  export type AnswerKeyVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerKeyVersion
     */
    select?: AnswerKeyVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerKeyVersion
     */
    omit?: AnswerKeyVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerKeyVersionInclude<ExtArgs> | null
  }


  /**
   * Model Objection
   */

  export type AggregateObjection = {
    _count: ObjectionCountAggregateOutputType | null
    _avg: ObjectionAvgAggregateOutputType | null
    _sum: ObjectionSumAggregateOutputType | null
    _min: ObjectionMinAggregateOutputType | null
    _max: ObjectionMaxAggregateOutputType | null
  }

  export type ObjectionAvgAggregateOutputType = {
    shiftId: number | null
    questionNo: number | null
  }

  export type ObjectionSumAggregateOutputType = {
    shiftId: number | null
    questionNo: number | null
  }

  export type ObjectionMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    questionNo: number | null
    keyVersionId: string | null
    rationale: string | null
    paymentStatus: string | null
    resolution: $Enums.ObjectionResolution | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type ObjectionMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    shiftId: number | null
    questionNo: number | null
    keyVersionId: string | null
    rationale: string | null
    paymentStatus: string | null
    resolution: $Enums.ObjectionResolution | null
    resolvedAt: Date | null
    createdAt: Date | null
  }

  export type ObjectionCountAggregateOutputType = {
    id: number
    applicantId: number
    shiftId: number
    questionNo: number
    keyVersionId: number
    rationale: number
    paymentStatus: number
    resolution: number
    resolvedAt: number
    createdAt: number
    _all: number
  }


  export type ObjectionAvgAggregateInputType = {
    shiftId?: true
    questionNo?: true
  }

  export type ObjectionSumAggregateInputType = {
    shiftId?: true
    questionNo?: true
  }

  export type ObjectionMinAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    questionNo?: true
    keyVersionId?: true
    rationale?: true
    paymentStatus?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type ObjectionMaxAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    questionNo?: true
    keyVersionId?: true
    rationale?: true
    paymentStatus?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
  }

  export type ObjectionCountAggregateInputType = {
    id?: true
    applicantId?: true
    shiftId?: true
    questionNo?: true
    keyVersionId?: true
    rationale?: true
    paymentStatus?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
    _all?: true
  }

  export type ObjectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Objection to aggregate.
     */
    where?: ObjectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Objections to fetch.
     */
    orderBy?: ObjectionOrderByWithRelationInput | ObjectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ObjectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Objections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Objections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Objections
    **/
    _count?: true | ObjectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ObjectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ObjectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ObjectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ObjectionMaxAggregateInputType
  }

  export type GetObjectionAggregateType<T extends ObjectionAggregateArgs> = {
        [P in keyof T & keyof AggregateObjection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateObjection[P]>
      : GetScalarType<T[P], AggregateObjection[P]>
  }




  export type ObjectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ObjectionWhereInput
    orderBy?: ObjectionOrderByWithAggregationInput | ObjectionOrderByWithAggregationInput[]
    by: ObjectionScalarFieldEnum[] | ObjectionScalarFieldEnum
    having?: ObjectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ObjectionCountAggregateInputType | true
    _avg?: ObjectionAvgAggregateInputType
    _sum?: ObjectionSumAggregateInputType
    _min?: ObjectionMinAggregateInputType
    _max?: ObjectionMaxAggregateInputType
  }

  export type ObjectionGroupByOutputType = {
    id: string
    applicantId: string
    shiftId: number
    questionNo: number
    keyVersionId: string
    rationale: string
    paymentStatus: string
    resolution: $Enums.ObjectionResolution
    resolvedAt: Date | null
    createdAt: Date
    _count: ObjectionCountAggregateOutputType | null
    _avg: ObjectionAvgAggregateOutputType | null
    _sum: ObjectionSumAggregateOutputType | null
    _min: ObjectionMinAggregateOutputType | null
    _max: ObjectionMaxAggregateOutputType | null
  }

  type GetObjectionGroupByPayload<T extends ObjectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ObjectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ObjectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ObjectionGroupByOutputType[P]>
            : GetScalarType<T[P], ObjectionGroupByOutputType[P]>
        }
      >
    >


  export type ObjectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    questionNo?: boolean
    keyVersionId?: boolean
    rationale?: boolean
    paymentStatus?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["objection"]>

  export type ObjectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    questionNo?: boolean
    keyVersionId?: boolean
    rationale?: boolean
    paymentStatus?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["objection"]>

  export type ObjectionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    questionNo?: boolean
    keyVersionId?: boolean
    rationale?: boolean
    paymentStatus?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["objection"]>

  export type ObjectionSelectScalar = {
    id?: boolean
    applicantId?: boolean
    shiftId?: boolean
    questionNo?: boolean
    keyVersionId?: boolean
    rationale?: boolean
    paymentStatus?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
  }

  export type ObjectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "shiftId" | "questionNo" | "keyVersionId" | "rationale" | "paymentStatus" | "resolution" | "resolvedAt" | "createdAt", ExtArgs["result"]["objection"]>

  export type $ObjectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Objection"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      shiftId: number
      questionNo: number
      keyVersionId: string
      rationale: string
      paymentStatus: string
      resolution: $Enums.ObjectionResolution
      resolvedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["objection"]>
    composites: {}
  }

  type ObjectionGetPayload<S extends boolean | null | undefined | ObjectionDefaultArgs> = $Result.GetResult<Prisma.$ObjectionPayload, S>

  type ObjectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ObjectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ObjectionCountAggregateInputType | true
    }

  export interface ObjectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Objection'], meta: { name: 'Objection' } }
    /**
     * Find zero or one Objection that matches the filter.
     * @param {ObjectionFindUniqueArgs} args - Arguments to find a Objection
     * @example
     * // Get one Objection
     * const objection = await prisma.objection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ObjectionFindUniqueArgs>(args: SelectSubset<T, ObjectionFindUniqueArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Objection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ObjectionFindUniqueOrThrowArgs} args - Arguments to find a Objection
     * @example
     * // Get one Objection
     * const objection = await prisma.objection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ObjectionFindUniqueOrThrowArgs>(args: SelectSubset<T, ObjectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Objection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionFindFirstArgs} args - Arguments to find a Objection
     * @example
     * // Get one Objection
     * const objection = await prisma.objection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ObjectionFindFirstArgs>(args?: SelectSubset<T, ObjectionFindFirstArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Objection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionFindFirstOrThrowArgs} args - Arguments to find a Objection
     * @example
     * // Get one Objection
     * const objection = await prisma.objection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ObjectionFindFirstOrThrowArgs>(args?: SelectSubset<T, ObjectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Objections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Objections
     * const objections = await prisma.objection.findMany()
     * 
     * // Get first 10 Objections
     * const objections = await prisma.objection.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const objectionWithIdOnly = await prisma.objection.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ObjectionFindManyArgs>(args?: SelectSubset<T, ObjectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Objection.
     * @param {ObjectionCreateArgs} args - Arguments to create a Objection.
     * @example
     * // Create one Objection
     * const Objection = await prisma.objection.create({
     *   data: {
     *     // ... data to create a Objection
     *   }
     * })
     * 
     */
    create<T extends ObjectionCreateArgs>(args: SelectSubset<T, ObjectionCreateArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Objections.
     * @param {ObjectionCreateManyArgs} args - Arguments to create many Objections.
     * @example
     * // Create many Objections
     * const objection = await prisma.objection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ObjectionCreateManyArgs>(args?: SelectSubset<T, ObjectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Objections and returns the data saved in the database.
     * @param {ObjectionCreateManyAndReturnArgs} args - Arguments to create many Objections.
     * @example
     * // Create many Objections
     * const objection = await prisma.objection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Objections and only return the `id`
     * const objectionWithIdOnly = await prisma.objection.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ObjectionCreateManyAndReturnArgs>(args?: SelectSubset<T, ObjectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Objection.
     * @param {ObjectionDeleteArgs} args - Arguments to delete one Objection.
     * @example
     * // Delete one Objection
     * const Objection = await prisma.objection.delete({
     *   where: {
     *     // ... filter to delete one Objection
     *   }
     * })
     * 
     */
    delete<T extends ObjectionDeleteArgs>(args: SelectSubset<T, ObjectionDeleteArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Objection.
     * @param {ObjectionUpdateArgs} args - Arguments to update one Objection.
     * @example
     * // Update one Objection
     * const objection = await prisma.objection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ObjectionUpdateArgs>(args: SelectSubset<T, ObjectionUpdateArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Objections.
     * @param {ObjectionDeleteManyArgs} args - Arguments to filter Objections to delete.
     * @example
     * // Delete a few Objections
     * const { count } = await prisma.objection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ObjectionDeleteManyArgs>(args?: SelectSubset<T, ObjectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Objections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Objections
     * const objection = await prisma.objection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ObjectionUpdateManyArgs>(args: SelectSubset<T, ObjectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Objections and returns the data updated in the database.
     * @param {ObjectionUpdateManyAndReturnArgs} args - Arguments to update many Objections.
     * @example
     * // Update many Objections
     * const objection = await prisma.objection.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Objections and only return the `id`
     * const objectionWithIdOnly = await prisma.objection.updateManyAndReturn({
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
    updateManyAndReturn<T extends ObjectionUpdateManyAndReturnArgs>(args: SelectSubset<T, ObjectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Objection.
     * @param {ObjectionUpsertArgs} args - Arguments to update or create a Objection.
     * @example
     * // Update or create a Objection
     * const objection = await prisma.objection.upsert({
     *   create: {
     *     // ... data to create a Objection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Objection we want to update
     *   }
     * })
     */
    upsert<T extends ObjectionUpsertArgs>(args: SelectSubset<T, ObjectionUpsertArgs<ExtArgs>>): Prisma__ObjectionClient<$Result.GetResult<Prisma.$ObjectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Objections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionCountArgs} args - Arguments to filter Objections to count.
     * @example
     * // Count the number of Objections
     * const count = await prisma.objection.count({
     *   where: {
     *     // ... the filter for the Objections we want to count
     *   }
     * })
    **/
    count<T extends ObjectionCountArgs>(
      args?: Subset<T, ObjectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ObjectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Objection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ObjectionAggregateArgs>(args: Subset<T, ObjectionAggregateArgs>): Prisma.PrismaPromise<GetObjectionAggregateType<T>>

    /**
     * Group by Objection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ObjectionGroupByArgs} args - Group by arguments.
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
      T extends ObjectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ObjectionGroupByArgs['orderBy'] }
        : { orderBy?: ObjectionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ObjectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetObjectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Objection model
   */
  readonly fields: ObjectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Objection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ObjectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the Objection model
   */
  interface ObjectionFieldRefs {
    readonly id: FieldRef<"Objection", 'String'>
    readonly applicantId: FieldRef<"Objection", 'String'>
    readonly shiftId: FieldRef<"Objection", 'Int'>
    readonly questionNo: FieldRef<"Objection", 'Int'>
    readonly keyVersionId: FieldRef<"Objection", 'String'>
    readonly rationale: FieldRef<"Objection", 'String'>
    readonly paymentStatus: FieldRef<"Objection", 'String'>
    readonly resolution: FieldRef<"Objection", 'ObjectionResolution'>
    readonly resolvedAt: FieldRef<"Objection", 'DateTime'>
    readonly createdAt: FieldRef<"Objection", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Objection findUnique
   */
  export type ObjectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter, which Objection to fetch.
     */
    where: ObjectionWhereUniqueInput
  }

  /**
   * Objection findUniqueOrThrow
   */
  export type ObjectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter, which Objection to fetch.
     */
    where: ObjectionWhereUniqueInput
  }

  /**
   * Objection findFirst
   */
  export type ObjectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter, which Objection to fetch.
     */
    where?: ObjectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Objections to fetch.
     */
    orderBy?: ObjectionOrderByWithRelationInput | ObjectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Objections.
     */
    cursor?: ObjectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Objections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Objections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Objections.
     */
    distinct?: ObjectionScalarFieldEnum | ObjectionScalarFieldEnum[]
  }

  /**
   * Objection findFirstOrThrow
   */
  export type ObjectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter, which Objection to fetch.
     */
    where?: ObjectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Objections to fetch.
     */
    orderBy?: ObjectionOrderByWithRelationInput | ObjectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Objections.
     */
    cursor?: ObjectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Objections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Objections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Objections.
     */
    distinct?: ObjectionScalarFieldEnum | ObjectionScalarFieldEnum[]
  }

  /**
   * Objection findMany
   */
  export type ObjectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter, which Objections to fetch.
     */
    where?: ObjectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Objections to fetch.
     */
    orderBy?: ObjectionOrderByWithRelationInput | ObjectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Objections.
     */
    cursor?: ObjectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Objections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Objections.
     */
    skip?: number
    distinct?: ObjectionScalarFieldEnum | ObjectionScalarFieldEnum[]
  }

  /**
   * Objection create
   */
  export type ObjectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * The data needed to create a Objection.
     */
    data: XOR<ObjectionCreateInput, ObjectionUncheckedCreateInput>
  }

  /**
   * Objection createMany
   */
  export type ObjectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Objections.
     */
    data: ObjectionCreateManyInput | ObjectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Objection createManyAndReturn
   */
  export type ObjectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * The data used to create many Objections.
     */
    data: ObjectionCreateManyInput | ObjectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Objection update
   */
  export type ObjectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * The data needed to update a Objection.
     */
    data: XOR<ObjectionUpdateInput, ObjectionUncheckedUpdateInput>
    /**
     * Choose, which Objection to update.
     */
    where: ObjectionWhereUniqueInput
  }

  /**
   * Objection updateMany
   */
  export type ObjectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Objections.
     */
    data: XOR<ObjectionUpdateManyMutationInput, ObjectionUncheckedUpdateManyInput>
    /**
     * Filter which Objections to update
     */
    where?: ObjectionWhereInput
    /**
     * Limit how many Objections to update.
     */
    limit?: number
  }

  /**
   * Objection updateManyAndReturn
   */
  export type ObjectionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * The data used to update Objections.
     */
    data: XOR<ObjectionUpdateManyMutationInput, ObjectionUncheckedUpdateManyInput>
    /**
     * Filter which Objections to update
     */
    where?: ObjectionWhereInput
    /**
     * Limit how many Objections to update.
     */
    limit?: number
  }

  /**
   * Objection upsert
   */
  export type ObjectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * The filter to search for the Objection to update in case it exists.
     */
    where: ObjectionWhereUniqueInput
    /**
     * In case the Objection found by the `where` argument doesn't exist, create a new Objection with this data.
     */
    create: XOR<ObjectionCreateInput, ObjectionUncheckedCreateInput>
    /**
     * In case the Objection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ObjectionUpdateInput, ObjectionUncheckedUpdateInput>
  }

  /**
   * Objection delete
   */
  export type ObjectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
    /**
     * Filter which Objection to delete.
     */
    where: ObjectionWhereUniqueInput
  }

  /**
   * Objection deleteMany
   */
  export type ObjectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Objections to delete
     */
    where?: ObjectionWhereInput
    /**
     * Limit how many Objections to delete.
     */
    limit?: number
  }

  /**
   * Objection without action
   */
  export type ObjectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Objection
     */
    select?: ObjectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Objection
     */
    omit?: ObjectionOmit<ExtArgs> | null
  }


  /**
   * Model NormalisationVersion
   */

  export type AggregateNormalisationVersion = {
    _count: NormalisationVersionCountAggregateOutputType | null
    _avg: NormalisationVersionAvgAggregateOutputType | null
    _sum: NormalisationVersionSumAggregateOutputType | null
    _min: NormalisationVersionMinAggregateOutputType | null
    _max: NormalisationVersionMaxAggregateOutputType | null
  }

  export type NormalisationVersionAvgAggregateOutputType = {
    versionNo: number | null
    overallMean: Decimal | null
    overallSd: Decimal | null
  }

  export type NormalisationVersionSumAggregateOutputType = {
    versionNo: number | null
    overallMean: Decimal | null
    overallSd: Decimal | null
  }

  export type NormalisationVersionMinAggregateOutputType = {
    id: string | null
    examCycle: string | null
    versionNo: number | null
    overallMean: Decimal | null
    overallSd: Decimal | null
    isFinal: boolean | null
    createdAt: Date | null
  }

  export type NormalisationVersionMaxAggregateOutputType = {
    id: string | null
    examCycle: string | null
    versionNo: number | null
    overallMean: Decimal | null
    overallSd: Decimal | null
    isFinal: boolean | null
    createdAt: Date | null
  }

  export type NormalisationVersionCountAggregateOutputType = {
    id: number
    examCycle: number
    versionNo: number
    shiftStats: number
    overallMean: number
    overallSd: number
    isFinal: number
    createdAt: number
    _all: number
  }


  export type NormalisationVersionAvgAggregateInputType = {
    versionNo?: true
    overallMean?: true
    overallSd?: true
  }

  export type NormalisationVersionSumAggregateInputType = {
    versionNo?: true
    overallMean?: true
    overallSd?: true
  }

  export type NormalisationVersionMinAggregateInputType = {
    id?: true
    examCycle?: true
    versionNo?: true
    overallMean?: true
    overallSd?: true
    isFinal?: true
    createdAt?: true
  }

  export type NormalisationVersionMaxAggregateInputType = {
    id?: true
    examCycle?: true
    versionNo?: true
    overallMean?: true
    overallSd?: true
    isFinal?: true
    createdAt?: true
  }

  export type NormalisationVersionCountAggregateInputType = {
    id?: true
    examCycle?: true
    versionNo?: true
    shiftStats?: true
    overallMean?: true
    overallSd?: true
    isFinal?: true
    createdAt?: true
    _all?: true
  }

  export type NormalisationVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NormalisationVersion to aggregate.
     */
    where?: NormalisationVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NormalisationVersions to fetch.
     */
    orderBy?: NormalisationVersionOrderByWithRelationInput | NormalisationVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NormalisationVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NormalisationVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NormalisationVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NormalisationVersions
    **/
    _count?: true | NormalisationVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NormalisationVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NormalisationVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NormalisationVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NormalisationVersionMaxAggregateInputType
  }

  export type GetNormalisationVersionAggregateType<T extends NormalisationVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateNormalisationVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNormalisationVersion[P]>
      : GetScalarType<T[P], AggregateNormalisationVersion[P]>
  }




  export type NormalisationVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NormalisationVersionWhereInput
    orderBy?: NormalisationVersionOrderByWithAggregationInput | NormalisationVersionOrderByWithAggregationInput[]
    by: NormalisationVersionScalarFieldEnum[] | NormalisationVersionScalarFieldEnum
    having?: NormalisationVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NormalisationVersionCountAggregateInputType | true
    _avg?: NormalisationVersionAvgAggregateInputType
    _sum?: NormalisationVersionSumAggregateInputType
    _min?: NormalisationVersionMinAggregateInputType
    _max?: NormalisationVersionMaxAggregateInputType
  }

  export type NormalisationVersionGroupByOutputType = {
    id: string
    examCycle: string
    versionNo: number
    shiftStats: JsonValue
    overallMean: Decimal
    overallSd: Decimal
    isFinal: boolean
    createdAt: Date
    _count: NormalisationVersionCountAggregateOutputType | null
    _avg: NormalisationVersionAvgAggregateOutputType | null
    _sum: NormalisationVersionSumAggregateOutputType | null
    _min: NormalisationVersionMinAggregateOutputType | null
    _max: NormalisationVersionMaxAggregateOutputType | null
  }

  type GetNormalisationVersionGroupByPayload<T extends NormalisationVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NormalisationVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NormalisationVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NormalisationVersionGroupByOutputType[P]>
            : GetScalarType<T[P], NormalisationVersionGroupByOutputType[P]>
        }
      >
    >


  export type NormalisationVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examCycle?: boolean
    versionNo?: boolean
    shiftStats?: boolean
    overallMean?: boolean
    overallSd?: boolean
    isFinal?: boolean
    createdAt?: boolean
    evaluations?: boolean | NormalisationVersion$evaluationsArgs<ExtArgs>
    _count?: boolean | NormalisationVersionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["normalisationVersion"]>

  export type NormalisationVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examCycle?: boolean
    versionNo?: boolean
    shiftStats?: boolean
    overallMean?: boolean
    overallSd?: boolean
    isFinal?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["normalisationVersion"]>

  export type NormalisationVersionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examCycle?: boolean
    versionNo?: boolean
    shiftStats?: boolean
    overallMean?: boolean
    overallSd?: boolean
    isFinal?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["normalisationVersion"]>

  export type NormalisationVersionSelectScalar = {
    id?: boolean
    examCycle?: boolean
    versionNo?: boolean
    shiftStats?: boolean
    overallMean?: boolean
    overallSd?: boolean
    isFinal?: boolean
    createdAt?: boolean
  }

  export type NormalisationVersionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "examCycle" | "versionNo" | "shiftStats" | "overallMean" | "overallSd" | "isFinal" | "createdAt", ExtArgs["result"]["normalisationVersion"]>
  export type NormalisationVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    evaluations?: boolean | NormalisationVersion$evaluationsArgs<ExtArgs>
    _count?: boolean | NormalisationVersionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type NormalisationVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type NormalisationVersionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $NormalisationVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NormalisationVersion"
    objects: {
      evaluations: Prisma.$SheetEvaluationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      examCycle: string
      versionNo: number
      shiftStats: Prisma.JsonValue
      overallMean: Prisma.Decimal
      overallSd: Prisma.Decimal
      isFinal: boolean
      createdAt: Date
    }, ExtArgs["result"]["normalisationVersion"]>
    composites: {}
  }

  type NormalisationVersionGetPayload<S extends boolean | null | undefined | NormalisationVersionDefaultArgs> = $Result.GetResult<Prisma.$NormalisationVersionPayload, S>

  type NormalisationVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NormalisationVersionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NormalisationVersionCountAggregateInputType | true
    }

  export interface NormalisationVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NormalisationVersion'], meta: { name: 'NormalisationVersion' } }
    /**
     * Find zero or one NormalisationVersion that matches the filter.
     * @param {NormalisationVersionFindUniqueArgs} args - Arguments to find a NormalisationVersion
     * @example
     * // Get one NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NormalisationVersionFindUniqueArgs>(args: SelectSubset<T, NormalisationVersionFindUniqueArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NormalisationVersion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NormalisationVersionFindUniqueOrThrowArgs} args - Arguments to find a NormalisationVersion
     * @example
     * // Get one NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NormalisationVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, NormalisationVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NormalisationVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionFindFirstArgs} args - Arguments to find a NormalisationVersion
     * @example
     * // Get one NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NormalisationVersionFindFirstArgs>(args?: SelectSubset<T, NormalisationVersionFindFirstArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NormalisationVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionFindFirstOrThrowArgs} args - Arguments to find a NormalisationVersion
     * @example
     * // Get one NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NormalisationVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, NormalisationVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NormalisationVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NormalisationVersions
     * const normalisationVersions = await prisma.normalisationVersion.findMany()
     * 
     * // Get first 10 NormalisationVersions
     * const normalisationVersions = await prisma.normalisationVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const normalisationVersionWithIdOnly = await prisma.normalisationVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NormalisationVersionFindManyArgs>(args?: SelectSubset<T, NormalisationVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NormalisationVersion.
     * @param {NormalisationVersionCreateArgs} args - Arguments to create a NormalisationVersion.
     * @example
     * // Create one NormalisationVersion
     * const NormalisationVersion = await prisma.normalisationVersion.create({
     *   data: {
     *     // ... data to create a NormalisationVersion
     *   }
     * })
     * 
     */
    create<T extends NormalisationVersionCreateArgs>(args: SelectSubset<T, NormalisationVersionCreateArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NormalisationVersions.
     * @param {NormalisationVersionCreateManyArgs} args - Arguments to create many NormalisationVersions.
     * @example
     * // Create many NormalisationVersions
     * const normalisationVersion = await prisma.normalisationVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NormalisationVersionCreateManyArgs>(args?: SelectSubset<T, NormalisationVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NormalisationVersions and returns the data saved in the database.
     * @param {NormalisationVersionCreateManyAndReturnArgs} args - Arguments to create many NormalisationVersions.
     * @example
     * // Create many NormalisationVersions
     * const normalisationVersion = await prisma.normalisationVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NormalisationVersions and only return the `id`
     * const normalisationVersionWithIdOnly = await prisma.normalisationVersion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NormalisationVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, NormalisationVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NormalisationVersion.
     * @param {NormalisationVersionDeleteArgs} args - Arguments to delete one NormalisationVersion.
     * @example
     * // Delete one NormalisationVersion
     * const NormalisationVersion = await prisma.normalisationVersion.delete({
     *   where: {
     *     // ... filter to delete one NormalisationVersion
     *   }
     * })
     * 
     */
    delete<T extends NormalisationVersionDeleteArgs>(args: SelectSubset<T, NormalisationVersionDeleteArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NormalisationVersion.
     * @param {NormalisationVersionUpdateArgs} args - Arguments to update one NormalisationVersion.
     * @example
     * // Update one NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NormalisationVersionUpdateArgs>(args: SelectSubset<T, NormalisationVersionUpdateArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NormalisationVersions.
     * @param {NormalisationVersionDeleteManyArgs} args - Arguments to filter NormalisationVersions to delete.
     * @example
     * // Delete a few NormalisationVersions
     * const { count } = await prisma.normalisationVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NormalisationVersionDeleteManyArgs>(args?: SelectSubset<T, NormalisationVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NormalisationVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NormalisationVersions
     * const normalisationVersion = await prisma.normalisationVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NormalisationVersionUpdateManyArgs>(args: SelectSubset<T, NormalisationVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NormalisationVersions and returns the data updated in the database.
     * @param {NormalisationVersionUpdateManyAndReturnArgs} args - Arguments to update many NormalisationVersions.
     * @example
     * // Update many NormalisationVersions
     * const normalisationVersion = await prisma.normalisationVersion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NormalisationVersions and only return the `id`
     * const normalisationVersionWithIdOnly = await prisma.normalisationVersion.updateManyAndReturn({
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
    updateManyAndReturn<T extends NormalisationVersionUpdateManyAndReturnArgs>(args: SelectSubset<T, NormalisationVersionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NormalisationVersion.
     * @param {NormalisationVersionUpsertArgs} args - Arguments to update or create a NormalisationVersion.
     * @example
     * // Update or create a NormalisationVersion
     * const normalisationVersion = await prisma.normalisationVersion.upsert({
     *   create: {
     *     // ... data to create a NormalisationVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NormalisationVersion we want to update
     *   }
     * })
     */
    upsert<T extends NormalisationVersionUpsertArgs>(args: SelectSubset<T, NormalisationVersionUpsertArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NormalisationVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionCountArgs} args - Arguments to filter NormalisationVersions to count.
     * @example
     * // Count the number of NormalisationVersions
     * const count = await prisma.normalisationVersion.count({
     *   where: {
     *     // ... the filter for the NormalisationVersions we want to count
     *   }
     * })
    **/
    count<T extends NormalisationVersionCountArgs>(
      args?: Subset<T, NormalisationVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NormalisationVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NormalisationVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NormalisationVersionAggregateArgs>(args: Subset<T, NormalisationVersionAggregateArgs>): Prisma.PrismaPromise<GetNormalisationVersionAggregateType<T>>

    /**
     * Group by NormalisationVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormalisationVersionGroupByArgs} args - Group by arguments.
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
      T extends NormalisationVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NormalisationVersionGroupByArgs['orderBy'] }
        : { orderBy?: NormalisationVersionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, NormalisationVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNormalisationVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NormalisationVersion model
   */
  readonly fields: NormalisationVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NormalisationVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NormalisationVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    evaluations<T extends NormalisationVersion$evaluationsArgs<ExtArgs> = {}>(args?: Subset<T, NormalisationVersion$evaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the NormalisationVersion model
   */
  interface NormalisationVersionFieldRefs {
    readonly id: FieldRef<"NormalisationVersion", 'String'>
    readonly examCycle: FieldRef<"NormalisationVersion", 'String'>
    readonly versionNo: FieldRef<"NormalisationVersion", 'Int'>
    readonly shiftStats: FieldRef<"NormalisationVersion", 'Json'>
    readonly overallMean: FieldRef<"NormalisationVersion", 'Decimal'>
    readonly overallSd: FieldRef<"NormalisationVersion", 'Decimal'>
    readonly isFinal: FieldRef<"NormalisationVersion", 'Boolean'>
    readonly createdAt: FieldRef<"NormalisationVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NormalisationVersion findUnique
   */
  export type NormalisationVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter, which NormalisationVersion to fetch.
     */
    where: NormalisationVersionWhereUniqueInput
  }

  /**
   * NormalisationVersion findUniqueOrThrow
   */
  export type NormalisationVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter, which NormalisationVersion to fetch.
     */
    where: NormalisationVersionWhereUniqueInput
  }

  /**
   * NormalisationVersion findFirst
   */
  export type NormalisationVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter, which NormalisationVersion to fetch.
     */
    where?: NormalisationVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NormalisationVersions to fetch.
     */
    orderBy?: NormalisationVersionOrderByWithRelationInput | NormalisationVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NormalisationVersions.
     */
    cursor?: NormalisationVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NormalisationVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NormalisationVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NormalisationVersions.
     */
    distinct?: NormalisationVersionScalarFieldEnum | NormalisationVersionScalarFieldEnum[]
  }

  /**
   * NormalisationVersion findFirstOrThrow
   */
  export type NormalisationVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter, which NormalisationVersion to fetch.
     */
    where?: NormalisationVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NormalisationVersions to fetch.
     */
    orderBy?: NormalisationVersionOrderByWithRelationInput | NormalisationVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NormalisationVersions.
     */
    cursor?: NormalisationVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NormalisationVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NormalisationVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NormalisationVersions.
     */
    distinct?: NormalisationVersionScalarFieldEnum | NormalisationVersionScalarFieldEnum[]
  }

  /**
   * NormalisationVersion findMany
   */
  export type NormalisationVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter, which NormalisationVersions to fetch.
     */
    where?: NormalisationVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NormalisationVersions to fetch.
     */
    orderBy?: NormalisationVersionOrderByWithRelationInput | NormalisationVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NormalisationVersions.
     */
    cursor?: NormalisationVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NormalisationVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NormalisationVersions.
     */
    skip?: number
    distinct?: NormalisationVersionScalarFieldEnum | NormalisationVersionScalarFieldEnum[]
  }

  /**
   * NormalisationVersion create
   */
  export type NormalisationVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a NormalisationVersion.
     */
    data: XOR<NormalisationVersionCreateInput, NormalisationVersionUncheckedCreateInput>
  }

  /**
   * NormalisationVersion createMany
   */
  export type NormalisationVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NormalisationVersions.
     */
    data: NormalisationVersionCreateManyInput | NormalisationVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NormalisationVersion createManyAndReturn
   */
  export type NormalisationVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * The data used to create many NormalisationVersions.
     */
    data: NormalisationVersionCreateManyInput | NormalisationVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NormalisationVersion update
   */
  export type NormalisationVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a NormalisationVersion.
     */
    data: XOR<NormalisationVersionUpdateInput, NormalisationVersionUncheckedUpdateInput>
    /**
     * Choose, which NormalisationVersion to update.
     */
    where: NormalisationVersionWhereUniqueInput
  }

  /**
   * NormalisationVersion updateMany
   */
  export type NormalisationVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NormalisationVersions.
     */
    data: XOR<NormalisationVersionUpdateManyMutationInput, NormalisationVersionUncheckedUpdateManyInput>
    /**
     * Filter which NormalisationVersions to update
     */
    where?: NormalisationVersionWhereInput
    /**
     * Limit how many NormalisationVersions to update.
     */
    limit?: number
  }

  /**
   * NormalisationVersion updateManyAndReturn
   */
  export type NormalisationVersionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * The data used to update NormalisationVersions.
     */
    data: XOR<NormalisationVersionUpdateManyMutationInput, NormalisationVersionUncheckedUpdateManyInput>
    /**
     * Filter which NormalisationVersions to update
     */
    where?: NormalisationVersionWhereInput
    /**
     * Limit how many NormalisationVersions to update.
     */
    limit?: number
  }

  /**
   * NormalisationVersion upsert
   */
  export type NormalisationVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the NormalisationVersion to update in case it exists.
     */
    where: NormalisationVersionWhereUniqueInput
    /**
     * In case the NormalisationVersion found by the `where` argument doesn't exist, create a new NormalisationVersion with this data.
     */
    create: XOR<NormalisationVersionCreateInput, NormalisationVersionUncheckedCreateInput>
    /**
     * In case the NormalisationVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NormalisationVersionUpdateInput, NormalisationVersionUncheckedUpdateInput>
  }

  /**
   * NormalisationVersion delete
   */
  export type NormalisationVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    /**
     * Filter which NormalisationVersion to delete.
     */
    where: NormalisationVersionWhereUniqueInput
  }

  /**
   * NormalisationVersion deleteMany
   */
  export type NormalisationVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NormalisationVersions to delete
     */
    where?: NormalisationVersionWhereInput
    /**
     * Limit how many NormalisationVersions to delete.
     */
    limit?: number
  }

  /**
   * NormalisationVersion.evaluations
   */
  export type NormalisationVersion$evaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    where?: SheetEvaluationWhereInput
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    cursor?: SheetEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * NormalisationVersion without action
   */
  export type NormalisationVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
  }


  /**
   * Model SheetEvaluation
   */

  export type AggregateSheetEvaluation = {
    _count: SheetEvaluationCountAggregateOutputType | null
    _avg: SheetEvaluationAvgAggregateOutputType | null
    _sum: SheetEvaluationSumAggregateOutputType | null
    _min: SheetEvaluationMinAggregateOutputType | null
    _max: SheetEvaluationMaxAggregateOutputType | null
  }

  export type SheetEvaluationAvgAggregateOutputType = {
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    correctCount: number | null
    wrongCount: number | null
    blankCount: number | null
  }

  export type SheetEvaluationSumAggregateOutputType = {
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    correctCount: number | null
    wrongCount: number | null
    blankCount: number | null
  }

  export type SheetEvaluationMinAggregateOutputType = {
    id: string | null
    sheetId: string | null
    answerKeyVersionId: string | null
    normalisationVersionId: string | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    correctCount: number | null
    wrongCount: number | null
    blankCount: number | null
    isCurrent: boolean | null
    createdAt: Date | null
  }

  export type SheetEvaluationMaxAggregateOutputType = {
    id: string | null
    sheetId: string | null
    answerKeyVersionId: string | null
    normalisationVersionId: string | null
    rawScore: Decimal | null
    normalisedScore: Decimal | null
    correctCount: number | null
    wrongCount: number | null
    blankCount: number | null
    isCurrent: boolean | null
    createdAt: Date | null
  }

  export type SheetEvaluationCountAggregateOutputType = {
    id: number
    sheetId: number
    answerKeyVersionId: number
    normalisationVersionId: number
    rawScore: number
    normalisedScore: number
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: number
    isCurrent: number
    createdAt: number
    _all: number
  }


  export type SheetEvaluationAvgAggregateInputType = {
    rawScore?: true
    normalisedScore?: true
    correctCount?: true
    wrongCount?: true
    blankCount?: true
  }

  export type SheetEvaluationSumAggregateInputType = {
    rawScore?: true
    normalisedScore?: true
    correctCount?: true
    wrongCount?: true
    blankCount?: true
  }

  export type SheetEvaluationMinAggregateInputType = {
    id?: true
    sheetId?: true
    answerKeyVersionId?: true
    normalisationVersionId?: true
    rawScore?: true
    normalisedScore?: true
    correctCount?: true
    wrongCount?: true
    blankCount?: true
    isCurrent?: true
    createdAt?: true
  }

  export type SheetEvaluationMaxAggregateInputType = {
    id?: true
    sheetId?: true
    answerKeyVersionId?: true
    normalisationVersionId?: true
    rawScore?: true
    normalisedScore?: true
    correctCount?: true
    wrongCount?: true
    blankCount?: true
    isCurrent?: true
    createdAt?: true
  }

  export type SheetEvaluationCountAggregateInputType = {
    id?: true
    sheetId?: true
    answerKeyVersionId?: true
    normalisationVersionId?: true
    rawScore?: true
    normalisedScore?: true
    correctCount?: true
    wrongCount?: true
    blankCount?: true
    questionBreakdown?: true
    isCurrent?: true
    createdAt?: true
    _all?: true
  }

  export type SheetEvaluationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetEvaluation to aggregate.
     */
    where?: SheetEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetEvaluations to fetch.
     */
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SheetEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SheetEvaluations
    **/
    _count?: true | SheetEvaluationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SheetEvaluationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SheetEvaluationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SheetEvaluationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SheetEvaluationMaxAggregateInputType
  }

  export type GetSheetEvaluationAggregateType<T extends SheetEvaluationAggregateArgs> = {
        [P in keyof T & keyof AggregateSheetEvaluation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSheetEvaluation[P]>
      : GetScalarType<T[P], AggregateSheetEvaluation[P]>
  }




  export type SheetEvaluationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetEvaluationWhereInput
    orderBy?: SheetEvaluationOrderByWithAggregationInput | SheetEvaluationOrderByWithAggregationInput[]
    by: SheetEvaluationScalarFieldEnum[] | SheetEvaluationScalarFieldEnum
    having?: SheetEvaluationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SheetEvaluationCountAggregateInputType | true
    _avg?: SheetEvaluationAvgAggregateInputType
    _sum?: SheetEvaluationSumAggregateInputType
    _min?: SheetEvaluationMinAggregateInputType
    _max?: SheetEvaluationMaxAggregateInputType
  }

  export type SheetEvaluationGroupByOutputType = {
    id: string
    sheetId: string
    answerKeyVersionId: string
    normalisationVersionId: string | null
    rawScore: Decimal
    normalisedScore: Decimal | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonValue
    isCurrent: boolean
    createdAt: Date
    _count: SheetEvaluationCountAggregateOutputType | null
    _avg: SheetEvaluationAvgAggregateOutputType | null
    _sum: SheetEvaluationSumAggregateOutputType | null
    _min: SheetEvaluationMinAggregateOutputType | null
    _max: SheetEvaluationMaxAggregateOutputType | null
  }

  type GetSheetEvaluationGroupByPayload<T extends SheetEvaluationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SheetEvaluationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SheetEvaluationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SheetEvaluationGroupByOutputType[P]>
            : GetScalarType<T[P], SheetEvaluationGroupByOutputType[P]>
        }
      >
    >


  export type SheetEvaluationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    answerKeyVersionId?: boolean
    normalisationVersionId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    correctCount?: boolean
    wrongCount?: boolean
    blankCount?: boolean
    questionBreakdown?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }, ExtArgs["result"]["sheetEvaluation"]>

  export type SheetEvaluationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    answerKeyVersionId?: boolean
    normalisationVersionId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    correctCount?: boolean
    wrongCount?: boolean
    blankCount?: boolean
    questionBreakdown?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }, ExtArgs["result"]["sheetEvaluation"]>

  export type SheetEvaluationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    answerKeyVersionId?: boolean
    normalisationVersionId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    correctCount?: boolean
    wrongCount?: boolean
    blankCount?: boolean
    questionBreakdown?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }, ExtArgs["result"]["sheetEvaluation"]>

  export type SheetEvaluationSelectScalar = {
    id?: boolean
    sheetId?: boolean
    answerKeyVersionId?: boolean
    normalisationVersionId?: boolean
    rawScore?: boolean
    normalisedScore?: boolean
    correctCount?: boolean
    wrongCount?: boolean
    blankCount?: boolean
    questionBreakdown?: boolean
    isCurrent?: boolean
    createdAt?: boolean
  }

  export type SheetEvaluationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sheetId" | "answerKeyVersionId" | "normalisationVersionId" | "rawScore" | "normalisedScore" | "correctCount" | "wrongCount" | "blankCount" | "questionBreakdown" | "isCurrent" | "createdAt", ExtArgs["result"]["sheetEvaluation"]>
  export type SheetEvaluationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }
  export type SheetEvaluationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }
  export type SheetEvaluationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | AnswerSheetDefaultArgs<ExtArgs>
    answerKeyVersion?: boolean | AnswerKeyVersionDefaultArgs<ExtArgs>
    normalisationVersion?: boolean | SheetEvaluation$normalisationVersionArgs<ExtArgs>
  }

  export type $SheetEvaluationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SheetEvaluation"
    objects: {
      sheet: Prisma.$AnswerSheetPayload<ExtArgs>
      answerKeyVersion: Prisma.$AnswerKeyVersionPayload<ExtArgs>
      normalisationVersion: Prisma.$NormalisationVersionPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sheetId: string
      answerKeyVersionId: string
      normalisationVersionId: string | null
      rawScore: Prisma.Decimal
      normalisedScore: Prisma.Decimal | null
      correctCount: number
      wrongCount: number
      blankCount: number
      questionBreakdown: Prisma.JsonValue
      isCurrent: boolean
      createdAt: Date
    }, ExtArgs["result"]["sheetEvaluation"]>
    composites: {}
  }

  type SheetEvaluationGetPayload<S extends boolean | null | undefined | SheetEvaluationDefaultArgs> = $Result.GetResult<Prisma.$SheetEvaluationPayload, S>

  type SheetEvaluationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SheetEvaluationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SheetEvaluationCountAggregateInputType | true
    }

  export interface SheetEvaluationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SheetEvaluation'], meta: { name: 'SheetEvaluation' } }
    /**
     * Find zero or one SheetEvaluation that matches the filter.
     * @param {SheetEvaluationFindUniqueArgs} args - Arguments to find a SheetEvaluation
     * @example
     * // Get one SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SheetEvaluationFindUniqueArgs>(args: SelectSubset<T, SheetEvaluationFindUniqueArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SheetEvaluation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SheetEvaluationFindUniqueOrThrowArgs} args - Arguments to find a SheetEvaluation
     * @example
     * // Get one SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SheetEvaluationFindUniqueOrThrowArgs>(args: SelectSubset<T, SheetEvaluationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetEvaluation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationFindFirstArgs} args - Arguments to find a SheetEvaluation
     * @example
     * // Get one SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SheetEvaluationFindFirstArgs>(args?: SelectSubset<T, SheetEvaluationFindFirstArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetEvaluation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationFindFirstOrThrowArgs} args - Arguments to find a SheetEvaluation
     * @example
     * // Get one SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SheetEvaluationFindFirstOrThrowArgs>(args?: SelectSubset<T, SheetEvaluationFindFirstOrThrowArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SheetEvaluations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SheetEvaluations
     * const sheetEvaluations = await prisma.sheetEvaluation.findMany()
     * 
     * // Get first 10 SheetEvaluations
     * const sheetEvaluations = await prisma.sheetEvaluation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sheetEvaluationWithIdOnly = await prisma.sheetEvaluation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SheetEvaluationFindManyArgs>(args?: SelectSubset<T, SheetEvaluationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SheetEvaluation.
     * @param {SheetEvaluationCreateArgs} args - Arguments to create a SheetEvaluation.
     * @example
     * // Create one SheetEvaluation
     * const SheetEvaluation = await prisma.sheetEvaluation.create({
     *   data: {
     *     // ... data to create a SheetEvaluation
     *   }
     * })
     * 
     */
    create<T extends SheetEvaluationCreateArgs>(args: SelectSubset<T, SheetEvaluationCreateArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SheetEvaluations.
     * @param {SheetEvaluationCreateManyArgs} args - Arguments to create many SheetEvaluations.
     * @example
     * // Create many SheetEvaluations
     * const sheetEvaluation = await prisma.sheetEvaluation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SheetEvaluationCreateManyArgs>(args?: SelectSubset<T, SheetEvaluationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SheetEvaluations and returns the data saved in the database.
     * @param {SheetEvaluationCreateManyAndReturnArgs} args - Arguments to create many SheetEvaluations.
     * @example
     * // Create many SheetEvaluations
     * const sheetEvaluation = await prisma.sheetEvaluation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SheetEvaluations and only return the `id`
     * const sheetEvaluationWithIdOnly = await prisma.sheetEvaluation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SheetEvaluationCreateManyAndReturnArgs>(args?: SelectSubset<T, SheetEvaluationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SheetEvaluation.
     * @param {SheetEvaluationDeleteArgs} args - Arguments to delete one SheetEvaluation.
     * @example
     * // Delete one SheetEvaluation
     * const SheetEvaluation = await prisma.sheetEvaluation.delete({
     *   where: {
     *     // ... filter to delete one SheetEvaluation
     *   }
     * })
     * 
     */
    delete<T extends SheetEvaluationDeleteArgs>(args: SelectSubset<T, SheetEvaluationDeleteArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SheetEvaluation.
     * @param {SheetEvaluationUpdateArgs} args - Arguments to update one SheetEvaluation.
     * @example
     * // Update one SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SheetEvaluationUpdateArgs>(args: SelectSubset<T, SheetEvaluationUpdateArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SheetEvaluations.
     * @param {SheetEvaluationDeleteManyArgs} args - Arguments to filter SheetEvaluations to delete.
     * @example
     * // Delete a few SheetEvaluations
     * const { count } = await prisma.sheetEvaluation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SheetEvaluationDeleteManyArgs>(args?: SelectSubset<T, SheetEvaluationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SheetEvaluations
     * const sheetEvaluation = await prisma.sheetEvaluation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SheetEvaluationUpdateManyArgs>(args: SelectSubset<T, SheetEvaluationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetEvaluations and returns the data updated in the database.
     * @param {SheetEvaluationUpdateManyAndReturnArgs} args - Arguments to update many SheetEvaluations.
     * @example
     * // Update many SheetEvaluations
     * const sheetEvaluation = await prisma.sheetEvaluation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SheetEvaluations and only return the `id`
     * const sheetEvaluationWithIdOnly = await prisma.sheetEvaluation.updateManyAndReturn({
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
    updateManyAndReturn<T extends SheetEvaluationUpdateManyAndReturnArgs>(args: SelectSubset<T, SheetEvaluationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SheetEvaluation.
     * @param {SheetEvaluationUpsertArgs} args - Arguments to update or create a SheetEvaluation.
     * @example
     * // Update or create a SheetEvaluation
     * const sheetEvaluation = await prisma.sheetEvaluation.upsert({
     *   create: {
     *     // ... data to create a SheetEvaluation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SheetEvaluation we want to update
     *   }
     * })
     */
    upsert<T extends SheetEvaluationUpsertArgs>(args: SelectSubset<T, SheetEvaluationUpsertArgs<ExtArgs>>): Prisma__SheetEvaluationClient<$Result.GetResult<Prisma.$SheetEvaluationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SheetEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationCountArgs} args - Arguments to filter SheetEvaluations to count.
     * @example
     * // Count the number of SheetEvaluations
     * const count = await prisma.sheetEvaluation.count({
     *   where: {
     *     // ... the filter for the SheetEvaluations we want to count
     *   }
     * })
    **/
    count<T extends SheetEvaluationCountArgs>(
      args?: Subset<T, SheetEvaluationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SheetEvaluationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SheetEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SheetEvaluationAggregateArgs>(args: Subset<T, SheetEvaluationAggregateArgs>): Prisma.PrismaPromise<GetSheetEvaluationAggregateType<T>>

    /**
     * Group by SheetEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetEvaluationGroupByArgs} args - Group by arguments.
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
      T extends SheetEvaluationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SheetEvaluationGroupByArgs['orderBy'] }
        : { orderBy?: SheetEvaluationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SheetEvaluationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSheetEvaluationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SheetEvaluation model
   */
  readonly fields: SheetEvaluationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SheetEvaluation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SheetEvaluationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sheet<T extends AnswerSheetDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnswerSheetDefaultArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    answerKeyVersion<T extends AnswerKeyVersionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnswerKeyVersionDefaultArgs<ExtArgs>>): Prisma__AnswerKeyVersionClient<$Result.GetResult<Prisma.$AnswerKeyVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    normalisationVersion<T extends SheetEvaluation$normalisationVersionArgs<ExtArgs> = {}>(args?: Subset<T, SheetEvaluation$normalisationVersionArgs<ExtArgs>>): Prisma__NormalisationVersionClient<$Result.GetResult<Prisma.$NormalisationVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SheetEvaluation model
   */
  interface SheetEvaluationFieldRefs {
    readonly id: FieldRef<"SheetEvaluation", 'String'>
    readonly sheetId: FieldRef<"SheetEvaluation", 'String'>
    readonly answerKeyVersionId: FieldRef<"SheetEvaluation", 'String'>
    readonly normalisationVersionId: FieldRef<"SheetEvaluation", 'String'>
    readonly rawScore: FieldRef<"SheetEvaluation", 'Decimal'>
    readonly normalisedScore: FieldRef<"SheetEvaluation", 'Decimal'>
    readonly correctCount: FieldRef<"SheetEvaluation", 'Int'>
    readonly wrongCount: FieldRef<"SheetEvaluation", 'Int'>
    readonly blankCount: FieldRef<"SheetEvaluation", 'Int'>
    readonly questionBreakdown: FieldRef<"SheetEvaluation", 'Json'>
    readonly isCurrent: FieldRef<"SheetEvaluation", 'Boolean'>
    readonly createdAt: FieldRef<"SheetEvaluation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SheetEvaluation findUnique
   */
  export type SheetEvaluationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SheetEvaluation to fetch.
     */
    where: SheetEvaluationWhereUniqueInput
  }

  /**
   * SheetEvaluation findUniqueOrThrow
   */
  export type SheetEvaluationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SheetEvaluation to fetch.
     */
    where: SheetEvaluationWhereUniqueInput
  }

  /**
   * SheetEvaluation findFirst
   */
  export type SheetEvaluationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SheetEvaluation to fetch.
     */
    where?: SheetEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetEvaluations to fetch.
     */
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetEvaluations.
     */
    cursor?: SheetEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetEvaluations.
     */
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * SheetEvaluation findFirstOrThrow
   */
  export type SheetEvaluationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SheetEvaluation to fetch.
     */
    where?: SheetEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetEvaluations to fetch.
     */
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetEvaluations.
     */
    cursor?: SheetEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetEvaluations.
     */
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * SheetEvaluation findMany
   */
  export type SheetEvaluationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SheetEvaluations to fetch.
     */
    where?: SheetEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetEvaluations to fetch.
     */
    orderBy?: SheetEvaluationOrderByWithRelationInput | SheetEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SheetEvaluations.
     */
    cursor?: SheetEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetEvaluations.
     */
    skip?: number
    distinct?: SheetEvaluationScalarFieldEnum | SheetEvaluationScalarFieldEnum[]
  }

  /**
   * SheetEvaluation create
   */
  export type SheetEvaluationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to create a SheetEvaluation.
     */
    data: XOR<SheetEvaluationCreateInput, SheetEvaluationUncheckedCreateInput>
  }

  /**
   * SheetEvaluation createMany
   */
  export type SheetEvaluationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SheetEvaluations.
     */
    data: SheetEvaluationCreateManyInput | SheetEvaluationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SheetEvaluation createManyAndReturn
   */
  export type SheetEvaluationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * The data used to create many SheetEvaluations.
     */
    data: SheetEvaluationCreateManyInput | SheetEvaluationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SheetEvaluation update
   */
  export type SheetEvaluationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to update a SheetEvaluation.
     */
    data: XOR<SheetEvaluationUpdateInput, SheetEvaluationUncheckedUpdateInput>
    /**
     * Choose, which SheetEvaluation to update.
     */
    where: SheetEvaluationWhereUniqueInput
  }

  /**
   * SheetEvaluation updateMany
   */
  export type SheetEvaluationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SheetEvaluations.
     */
    data: XOR<SheetEvaluationUpdateManyMutationInput, SheetEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which SheetEvaluations to update
     */
    where?: SheetEvaluationWhereInput
    /**
     * Limit how many SheetEvaluations to update.
     */
    limit?: number
  }

  /**
   * SheetEvaluation updateManyAndReturn
   */
  export type SheetEvaluationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * The data used to update SheetEvaluations.
     */
    data: XOR<SheetEvaluationUpdateManyMutationInput, SheetEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which SheetEvaluations to update
     */
    where?: SheetEvaluationWhereInput
    /**
     * Limit how many SheetEvaluations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SheetEvaluation upsert
   */
  export type SheetEvaluationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * The filter to search for the SheetEvaluation to update in case it exists.
     */
    where: SheetEvaluationWhereUniqueInput
    /**
     * In case the SheetEvaluation found by the `where` argument doesn't exist, create a new SheetEvaluation with this data.
     */
    create: XOR<SheetEvaluationCreateInput, SheetEvaluationUncheckedCreateInput>
    /**
     * In case the SheetEvaluation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SheetEvaluationUpdateInput, SheetEvaluationUncheckedUpdateInput>
  }

  /**
   * SheetEvaluation delete
   */
  export type SheetEvaluationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
    /**
     * Filter which SheetEvaluation to delete.
     */
    where: SheetEvaluationWhereUniqueInput
  }

  /**
   * SheetEvaluation deleteMany
   */
  export type SheetEvaluationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetEvaluations to delete
     */
    where?: SheetEvaluationWhereInput
    /**
     * Limit how many SheetEvaluations to delete.
     */
    limit?: number
  }

  /**
   * SheetEvaluation.normalisationVersion
   */
  export type SheetEvaluation$normalisationVersionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormalisationVersion
     */
    select?: NormalisationVersionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NormalisationVersion
     */
    omit?: NormalisationVersionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormalisationVersionInclude<ExtArgs> | null
    where?: NormalisationVersionWhereInput
  }

  /**
   * SheetEvaluation without action
   */
  export type SheetEvaluationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetEvaluation
     */
    select?: SheetEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetEvaluation
     */
    omit?: SheetEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetEvaluationInclude<ExtArgs> | null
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


  export const UploadSessionScalarFieldEnum: {
    id: 'id',
    hubId: 'hubId',
    batchChecksum: 'batchChecksum',
    totalChunks: 'totalChunks',
    receivedChunksJson: 'receivedChunksJson',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UploadSessionScalarFieldEnum = (typeof UploadSessionScalarFieldEnum)[keyof typeof UploadSessionScalarFieldEnum]


  export const AnswerSheetScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    shiftId: 'shiftId',
    barcode: 'barcode',
    objectKey: 'objectKey',
    imageSha256: 'imageSha256',
    ingestStatus: 'ingestStatus',
    parsedResponses: 'parsedResponses',
    dispositionReason: 'dispositionReason',
    operatorId: 'operatorId',
    resolvedAt: 'resolvedAt',
    createdAt: 'createdAt'
  };

  export type AnswerSheetScalarFieldEnum = (typeof AnswerSheetScalarFieldEnum)[keyof typeof AnswerSheetScalarFieldEnum]


  export const ManualReviewTaskScalarFieldEnum: {
    id: 'id',
    sheetId: 'sheetId',
    reason: 'reason',
    assignedTo: 'assignedTo',
    resolvedResponses: 'resolvedResponses',
    disposition: 'disposition',
    resolvedAt: 'resolvedAt'
  };

  export type ManualReviewTaskScalarFieldEnum = (typeof ManualReviewTaskScalarFieldEnum)[keyof typeof ManualReviewTaskScalarFieldEnum]


  export const CorruptSheetQuarantineScalarFieldEnum: {
    id: 'id',
    hubId: 'hubId',
    batchId: 'batchId',
    objectKey: 'objectKey',
    errorReason: 'errorReason',
    resolved: 'resolved',
    operatorId: 'operatorId',
    resolvedAt: 'resolvedAt',
    createdAt: 'createdAt'
  };

  export type CorruptSheetQuarantineScalarFieldEnum = (typeof CorruptSheetQuarantineScalarFieldEnum)[keyof typeof CorruptSheetQuarantineScalarFieldEnum]


  export const AttendanceRecordScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    shiftId: 'shiftId',
    centreId: 'centreId',
    status: 'status',
    markedAt: 'markedAt',
    syncedAt: 'syncedAt'
  };

  export type AttendanceRecordScalarFieldEnum = (typeof AttendanceRecordScalarFieldEnum)[keyof typeof AttendanceRecordScalarFieldEnum]


  export const AnswerKeyVersionScalarFieldEnum: {
    id: 'id',
    shiftId: 'shiftId',
    versionNo: 'versionNo',
    stage: 'stage',
    keyItems: 'keyItems',
    publishedAt: 'publishedAt'
  };

  export type AnswerKeyVersionScalarFieldEnum = (typeof AnswerKeyVersionScalarFieldEnum)[keyof typeof AnswerKeyVersionScalarFieldEnum]


  export const ObjectionScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    shiftId: 'shiftId',
    questionNo: 'questionNo',
    keyVersionId: 'keyVersionId',
    rationale: 'rationale',
    paymentStatus: 'paymentStatus',
    resolution: 'resolution',
    resolvedAt: 'resolvedAt',
    createdAt: 'createdAt'
  };

  export type ObjectionScalarFieldEnum = (typeof ObjectionScalarFieldEnum)[keyof typeof ObjectionScalarFieldEnum]


  export const NormalisationVersionScalarFieldEnum: {
    id: 'id',
    examCycle: 'examCycle',
    versionNo: 'versionNo',
    shiftStats: 'shiftStats',
    overallMean: 'overallMean',
    overallSd: 'overallSd',
    isFinal: 'isFinal',
    createdAt: 'createdAt'
  };

  export type NormalisationVersionScalarFieldEnum = (typeof NormalisationVersionScalarFieldEnum)[keyof typeof NormalisationVersionScalarFieldEnum]


  export const SheetEvaluationScalarFieldEnum: {
    id: 'id',
    sheetId: 'sheetId',
    answerKeyVersionId: 'answerKeyVersionId',
    normalisationVersionId: 'normalisationVersionId',
    rawScore: 'rawScore',
    normalisedScore: 'normalisedScore',
    correctCount: 'correctCount',
    wrongCount: 'wrongCount',
    blankCount: 'blankCount',
    questionBreakdown: 'questionBreakdown',
    isCurrent: 'isCurrent',
    createdAt: 'createdAt'
  };

  export type SheetEvaluationScalarFieldEnum = (typeof SheetEvaluationScalarFieldEnum)[keyof typeof SheetEvaluationScalarFieldEnum]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'UploadSessionStatus'
   */
  export type EnumUploadSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UploadSessionStatus'>
    


  /**
   * Reference to a field of type 'UploadSessionStatus[]'
   */
  export type ListEnumUploadSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UploadSessionStatus[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SheetIngestStatus'
   */
  export type EnumSheetIngestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SheetIngestStatus'>
    


  /**
   * Reference to a field of type 'SheetIngestStatus[]'
   */
  export type ListEnumSheetIngestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SheetIngestStatus[]'>
    


  /**
   * Reference to a field of type 'ReviewDisposition'
   */
  export type EnumReviewDispositionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReviewDisposition'>
    


  /**
   * Reference to a field of type 'ReviewDisposition[]'
   */
  export type ListEnumReviewDispositionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReviewDisposition[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'AttendanceStatus'
   */
  export type EnumAttendanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceStatus'>
    


  /**
   * Reference to a field of type 'AttendanceStatus[]'
   */
  export type ListEnumAttendanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceStatus[]'>
    


  /**
   * Reference to a field of type 'AnswerKeyStage'
   */
  export type EnumAnswerKeyStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AnswerKeyStage'>
    


  /**
   * Reference to a field of type 'AnswerKeyStage[]'
   */
  export type ListEnumAnswerKeyStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AnswerKeyStage[]'>
    


  /**
   * Reference to a field of type 'ObjectionResolution'
   */
  export type EnumObjectionResolutionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObjectionResolution'>
    


  /**
   * Reference to a field of type 'ObjectionResolution[]'
   */
  export type ListEnumObjectionResolutionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObjectionResolution[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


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


  export type UploadSessionWhereInput = {
    AND?: UploadSessionWhereInput | UploadSessionWhereInput[]
    OR?: UploadSessionWhereInput[]
    NOT?: UploadSessionWhereInput | UploadSessionWhereInput[]
    id?: UuidFilter<"UploadSession"> | string
    hubId?: StringFilter<"UploadSession"> | string
    batchChecksum?: StringFilter<"UploadSession"> | string
    totalChunks?: IntFilter<"UploadSession"> | number
    receivedChunksJson?: JsonFilter<"UploadSession">
    status?: EnumUploadSessionStatusFilter<"UploadSession"> | $Enums.UploadSessionStatus
    createdAt?: DateTimeFilter<"UploadSession"> | Date | string
    updatedAt?: DateTimeFilter<"UploadSession"> | Date | string
  }

  export type UploadSessionOrderByWithRelationInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchChecksum?: SortOrder
    totalChunks?: SortOrder
    receivedChunksJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UploadSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    hubId_batchChecksum?: UploadSessionHubIdBatchChecksumCompoundUniqueInput
    AND?: UploadSessionWhereInput | UploadSessionWhereInput[]
    OR?: UploadSessionWhereInput[]
    NOT?: UploadSessionWhereInput | UploadSessionWhereInput[]
    hubId?: StringFilter<"UploadSession"> | string
    batchChecksum?: StringFilter<"UploadSession"> | string
    totalChunks?: IntFilter<"UploadSession"> | number
    receivedChunksJson?: JsonFilter<"UploadSession">
    status?: EnumUploadSessionStatusFilter<"UploadSession"> | $Enums.UploadSessionStatus
    createdAt?: DateTimeFilter<"UploadSession"> | Date | string
    updatedAt?: DateTimeFilter<"UploadSession"> | Date | string
  }, "id" | "hubId_batchChecksum">

  export type UploadSessionOrderByWithAggregationInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchChecksum?: SortOrder
    totalChunks?: SortOrder
    receivedChunksJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UploadSessionCountOrderByAggregateInput
    _avg?: UploadSessionAvgOrderByAggregateInput
    _max?: UploadSessionMaxOrderByAggregateInput
    _min?: UploadSessionMinOrderByAggregateInput
    _sum?: UploadSessionSumOrderByAggregateInput
  }

  export type UploadSessionScalarWhereWithAggregatesInput = {
    AND?: UploadSessionScalarWhereWithAggregatesInput | UploadSessionScalarWhereWithAggregatesInput[]
    OR?: UploadSessionScalarWhereWithAggregatesInput[]
    NOT?: UploadSessionScalarWhereWithAggregatesInput | UploadSessionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"UploadSession"> | string
    hubId?: StringWithAggregatesFilter<"UploadSession"> | string
    batchChecksum?: StringWithAggregatesFilter<"UploadSession"> | string
    totalChunks?: IntWithAggregatesFilter<"UploadSession"> | number
    receivedChunksJson?: JsonWithAggregatesFilter<"UploadSession">
    status?: EnumUploadSessionStatusWithAggregatesFilter<"UploadSession"> | $Enums.UploadSessionStatus
    createdAt?: DateTimeWithAggregatesFilter<"UploadSession"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"UploadSession"> | Date | string
  }

  export type AnswerSheetWhereInput = {
    AND?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    OR?: AnswerSheetWhereInput[]
    NOT?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    id?: UuidFilter<"AnswerSheet"> | string
    applicantId?: UuidFilter<"AnswerSheet"> | string
    shiftId?: IntFilter<"AnswerSheet"> | number
    barcode?: StringFilter<"AnswerSheet"> | string
    objectKey?: StringFilter<"AnswerSheet"> | string
    imageSha256?: StringFilter<"AnswerSheet"> | string
    ingestStatus?: EnumSheetIngestStatusFilter<"AnswerSheet"> | $Enums.SheetIngestStatus
    parsedResponses?: JsonNullableFilter<"AnswerSheet">
    dispositionReason?: StringNullableFilter<"AnswerSheet"> | string | null
    operatorId?: StringNullableFilter<"AnswerSheet"> | string | null
    resolvedAt?: DateTimeNullableFilter<"AnswerSheet"> | Date | string | null
    createdAt?: DateTimeFilter<"AnswerSheet"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
    manualReview?: XOR<ManualReviewTaskNullableScalarRelationFilter, ManualReviewTaskWhereInput> | null
  }

  export type AnswerSheetOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    barcode?: SortOrder
    objectKey?: SortOrder
    imageSha256?: SortOrder
    ingestStatus?: SortOrder
    parsedResponses?: SortOrderInput | SortOrder
    dispositionReason?: SortOrderInput | SortOrder
    operatorId?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    evaluations?: SheetEvaluationOrderByRelationAggregateInput
    manualReview?: ManualReviewTaskOrderByWithRelationInput
  }

  export type AnswerSheetWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    barcode?: string
    imageSha256?: string
    applicantId_shiftId?: AnswerSheetApplicantIdShiftIdCompoundUniqueInput
    AND?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    OR?: AnswerSheetWhereInput[]
    NOT?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    applicantId?: UuidFilter<"AnswerSheet"> | string
    shiftId?: IntFilter<"AnswerSheet"> | number
    objectKey?: StringFilter<"AnswerSheet"> | string
    ingestStatus?: EnumSheetIngestStatusFilter<"AnswerSheet"> | $Enums.SheetIngestStatus
    parsedResponses?: JsonNullableFilter<"AnswerSheet">
    dispositionReason?: StringNullableFilter<"AnswerSheet"> | string | null
    operatorId?: StringNullableFilter<"AnswerSheet"> | string | null
    resolvedAt?: DateTimeNullableFilter<"AnswerSheet"> | Date | string | null
    createdAt?: DateTimeFilter<"AnswerSheet"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
    manualReview?: XOR<ManualReviewTaskNullableScalarRelationFilter, ManualReviewTaskWhereInput> | null
  }, "id" | "barcode" | "imageSha256" | "applicantId_shiftId">

  export type AnswerSheetOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    barcode?: SortOrder
    objectKey?: SortOrder
    imageSha256?: SortOrder
    ingestStatus?: SortOrder
    parsedResponses?: SortOrderInput | SortOrder
    dispositionReason?: SortOrderInput | SortOrder
    operatorId?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AnswerSheetCountOrderByAggregateInput
    _avg?: AnswerSheetAvgOrderByAggregateInput
    _max?: AnswerSheetMaxOrderByAggregateInput
    _min?: AnswerSheetMinOrderByAggregateInput
    _sum?: AnswerSheetSumOrderByAggregateInput
  }

  export type AnswerSheetScalarWhereWithAggregatesInput = {
    AND?: AnswerSheetScalarWhereWithAggregatesInput | AnswerSheetScalarWhereWithAggregatesInput[]
    OR?: AnswerSheetScalarWhereWithAggregatesInput[]
    NOT?: AnswerSheetScalarWhereWithAggregatesInput | AnswerSheetScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AnswerSheet"> | string
    applicantId?: UuidWithAggregatesFilter<"AnswerSheet"> | string
    shiftId?: IntWithAggregatesFilter<"AnswerSheet"> | number
    barcode?: StringWithAggregatesFilter<"AnswerSheet"> | string
    objectKey?: StringWithAggregatesFilter<"AnswerSheet"> | string
    imageSha256?: StringWithAggregatesFilter<"AnswerSheet"> | string
    ingestStatus?: EnumSheetIngestStatusWithAggregatesFilter<"AnswerSheet"> | $Enums.SheetIngestStatus
    parsedResponses?: JsonNullableWithAggregatesFilter<"AnswerSheet">
    dispositionReason?: StringNullableWithAggregatesFilter<"AnswerSheet"> | string | null
    operatorId?: StringNullableWithAggregatesFilter<"AnswerSheet"> | string | null
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"AnswerSheet"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AnswerSheet"> | Date | string
  }

  export type ManualReviewTaskWhereInput = {
    AND?: ManualReviewTaskWhereInput | ManualReviewTaskWhereInput[]
    OR?: ManualReviewTaskWhereInput[]
    NOT?: ManualReviewTaskWhereInput | ManualReviewTaskWhereInput[]
    id?: UuidFilter<"ManualReviewTask"> | string
    sheetId?: UuidFilter<"ManualReviewTask"> | string
    reason?: StringFilter<"ManualReviewTask"> | string
    assignedTo?: StringNullableFilter<"ManualReviewTask"> | string | null
    resolvedResponses?: JsonNullableFilter<"ManualReviewTask">
    disposition?: EnumReviewDispositionFilter<"ManualReviewTask"> | $Enums.ReviewDisposition
    resolvedAt?: DateTimeNullableFilter<"ManualReviewTask"> | Date | string | null
    sheet?: XOR<AnswerSheetScalarRelationFilter, AnswerSheetWhereInput>
  }

  export type ManualReviewTaskOrderByWithRelationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    reason?: SortOrder
    assignedTo?: SortOrderInput | SortOrder
    resolvedResponses?: SortOrderInput | SortOrder
    disposition?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    sheet?: AnswerSheetOrderByWithRelationInput
  }

  export type ManualReviewTaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sheetId?: string
    AND?: ManualReviewTaskWhereInput | ManualReviewTaskWhereInput[]
    OR?: ManualReviewTaskWhereInput[]
    NOT?: ManualReviewTaskWhereInput | ManualReviewTaskWhereInput[]
    reason?: StringFilter<"ManualReviewTask"> | string
    assignedTo?: StringNullableFilter<"ManualReviewTask"> | string | null
    resolvedResponses?: JsonNullableFilter<"ManualReviewTask">
    disposition?: EnumReviewDispositionFilter<"ManualReviewTask"> | $Enums.ReviewDisposition
    resolvedAt?: DateTimeNullableFilter<"ManualReviewTask"> | Date | string | null
    sheet?: XOR<AnswerSheetScalarRelationFilter, AnswerSheetWhereInput>
  }, "id" | "sheetId">

  export type ManualReviewTaskOrderByWithAggregationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    reason?: SortOrder
    assignedTo?: SortOrderInput | SortOrder
    resolvedResponses?: SortOrderInput | SortOrder
    disposition?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    _count?: ManualReviewTaskCountOrderByAggregateInput
    _max?: ManualReviewTaskMaxOrderByAggregateInput
    _min?: ManualReviewTaskMinOrderByAggregateInput
  }

  export type ManualReviewTaskScalarWhereWithAggregatesInput = {
    AND?: ManualReviewTaskScalarWhereWithAggregatesInput | ManualReviewTaskScalarWhereWithAggregatesInput[]
    OR?: ManualReviewTaskScalarWhereWithAggregatesInput[]
    NOT?: ManualReviewTaskScalarWhereWithAggregatesInput | ManualReviewTaskScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ManualReviewTask"> | string
    sheetId?: UuidWithAggregatesFilter<"ManualReviewTask"> | string
    reason?: StringWithAggregatesFilter<"ManualReviewTask"> | string
    assignedTo?: StringNullableWithAggregatesFilter<"ManualReviewTask"> | string | null
    resolvedResponses?: JsonNullableWithAggregatesFilter<"ManualReviewTask">
    disposition?: EnumReviewDispositionWithAggregatesFilter<"ManualReviewTask"> | $Enums.ReviewDisposition
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"ManualReviewTask"> | Date | string | null
  }

  export type CorruptSheetQuarantineWhereInput = {
    AND?: CorruptSheetQuarantineWhereInput | CorruptSheetQuarantineWhereInput[]
    OR?: CorruptSheetQuarantineWhereInput[]
    NOT?: CorruptSheetQuarantineWhereInput | CorruptSheetQuarantineWhereInput[]
    id?: UuidFilter<"CorruptSheetQuarantine"> | string
    hubId?: StringFilter<"CorruptSheetQuarantine"> | string
    batchId?: StringFilter<"CorruptSheetQuarantine"> | string
    objectKey?: StringFilter<"CorruptSheetQuarantine"> | string
    errorReason?: StringFilter<"CorruptSheetQuarantine"> | string
    resolved?: BoolFilter<"CorruptSheetQuarantine"> | boolean
    operatorId?: StringNullableFilter<"CorruptSheetQuarantine"> | string | null
    resolvedAt?: DateTimeNullableFilter<"CorruptSheetQuarantine"> | Date | string | null
    createdAt?: DateTimeFilter<"CorruptSheetQuarantine"> | Date | string
  }

  export type CorruptSheetQuarantineOrderByWithRelationInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchId?: SortOrder
    objectKey?: SortOrder
    errorReason?: SortOrder
    resolved?: SortOrder
    operatorId?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type CorruptSheetQuarantineWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CorruptSheetQuarantineWhereInput | CorruptSheetQuarantineWhereInput[]
    OR?: CorruptSheetQuarantineWhereInput[]
    NOT?: CorruptSheetQuarantineWhereInput | CorruptSheetQuarantineWhereInput[]
    hubId?: StringFilter<"CorruptSheetQuarantine"> | string
    batchId?: StringFilter<"CorruptSheetQuarantine"> | string
    objectKey?: StringFilter<"CorruptSheetQuarantine"> | string
    errorReason?: StringFilter<"CorruptSheetQuarantine"> | string
    resolved?: BoolFilter<"CorruptSheetQuarantine"> | boolean
    operatorId?: StringNullableFilter<"CorruptSheetQuarantine"> | string | null
    resolvedAt?: DateTimeNullableFilter<"CorruptSheetQuarantine"> | Date | string | null
    createdAt?: DateTimeFilter<"CorruptSheetQuarantine"> | Date | string
  }, "id">

  export type CorruptSheetQuarantineOrderByWithAggregationInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchId?: SortOrder
    objectKey?: SortOrder
    errorReason?: SortOrder
    resolved?: SortOrder
    operatorId?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CorruptSheetQuarantineCountOrderByAggregateInput
    _max?: CorruptSheetQuarantineMaxOrderByAggregateInput
    _min?: CorruptSheetQuarantineMinOrderByAggregateInput
  }

  export type CorruptSheetQuarantineScalarWhereWithAggregatesInput = {
    AND?: CorruptSheetQuarantineScalarWhereWithAggregatesInput | CorruptSheetQuarantineScalarWhereWithAggregatesInput[]
    OR?: CorruptSheetQuarantineScalarWhereWithAggregatesInput[]
    NOT?: CorruptSheetQuarantineScalarWhereWithAggregatesInput | CorruptSheetQuarantineScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CorruptSheetQuarantine"> | string
    hubId?: StringWithAggregatesFilter<"CorruptSheetQuarantine"> | string
    batchId?: StringWithAggregatesFilter<"CorruptSheetQuarantine"> | string
    objectKey?: StringWithAggregatesFilter<"CorruptSheetQuarantine"> | string
    errorReason?: StringWithAggregatesFilter<"CorruptSheetQuarantine"> | string
    resolved?: BoolWithAggregatesFilter<"CorruptSheetQuarantine"> | boolean
    operatorId?: StringNullableWithAggregatesFilter<"CorruptSheetQuarantine"> | string | null
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"CorruptSheetQuarantine"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CorruptSheetQuarantine"> | Date | string
  }

  export type AttendanceRecordWhereInput = {
    AND?: AttendanceRecordWhereInput | AttendanceRecordWhereInput[]
    OR?: AttendanceRecordWhereInput[]
    NOT?: AttendanceRecordWhereInput | AttendanceRecordWhereInput[]
    id?: UuidFilter<"AttendanceRecord"> | string
    applicantId?: UuidFilter<"AttendanceRecord"> | string
    shiftId?: IntFilter<"AttendanceRecord"> | number
    centreId?: UuidFilter<"AttendanceRecord"> | string
    status?: EnumAttendanceStatusFilter<"AttendanceRecord"> | $Enums.AttendanceStatus
    markedAt?: DateTimeFilter<"AttendanceRecord"> | Date | string
    syncedAt?: DateTimeFilter<"AttendanceRecord"> | Date | string
  }

  export type AttendanceRecordOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    centreId?: SortOrder
    status?: SortOrder
    markedAt?: SortOrder
    syncedAt?: SortOrder
  }

  export type AttendanceRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId_shiftId?: AttendanceRecordApplicantIdShiftIdCompoundUniqueInput
    AND?: AttendanceRecordWhereInput | AttendanceRecordWhereInput[]
    OR?: AttendanceRecordWhereInput[]
    NOT?: AttendanceRecordWhereInput | AttendanceRecordWhereInput[]
    applicantId?: UuidFilter<"AttendanceRecord"> | string
    shiftId?: IntFilter<"AttendanceRecord"> | number
    centreId?: UuidFilter<"AttendanceRecord"> | string
    status?: EnumAttendanceStatusFilter<"AttendanceRecord"> | $Enums.AttendanceStatus
    markedAt?: DateTimeFilter<"AttendanceRecord"> | Date | string
    syncedAt?: DateTimeFilter<"AttendanceRecord"> | Date | string
  }, "id" | "applicantId_shiftId">

  export type AttendanceRecordOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    centreId?: SortOrder
    status?: SortOrder
    markedAt?: SortOrder
    syncedAt?: SortOrder
    _count?: AttendanceRecordCountOrderByAggregateInput
    _avg?: AttendanceRecordAvgOrderByAggregateInput
    _max?: AttendanceRecordMaxOrderByAggregateInput
    _min?: AttendanceRecordMinOrderByAggregateInput
    _sum?: AttendanceRecordSumOrderByAggregateInput
  }

  export type AttendanceRecordScalarWhereWithAggregatesInput = {
    AND?: AttendanceRecordScalarWhereWithAggregatesInput | AttendanceRecordScalarWhereWithAggregatesInput[]
    OR?: AttendanceRecordScalarWhereWithAggregatesInput[]
    NOT?: AttendanceRecordScalarWhereWithAggregatesInput | AttendanceRecordScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AttendanceRecord"> | string
    applicantId?: UuidWithAggregatesFilter<"AttendanceRecord"> | string
    shiftId?: IntWithAggregatesFilter<"AttendanceRecord"> | number
    centreId?: UuidWithAggregatesFilter<"AttendanceRecord"> | string
    status?: EnumAttendanceStatusWithAggregatesFilter<"AttendanceRecord"> | $Enums.AttendanceStatus
    markedAt?: DateTimeWithAggregatesFilter<"AttendanceRecord"> | Date | string
    syncedAt?: DateTimeWithAggregatesFilter<"AttendanceRecord"> | Date | string
  }

  export type AnswerKeyVersionWhereInput = {
    AND?: AnswerKeyVersionWhereInput | AnswerKeyVersionWhereInput[]
    OR?: AnswerKeyVersionWhereInput[]
    NOT?: AnswerKeyVersionWhereInput | AnswerKeyVersionWhereInput[]
    id?: UuidFilter<"AnswerKeyVersion"> | string
    shiftId?: IntFilter<"AnswerKeyVersion"> | number
    versionNo?: IntFilter<"AnswerKeyVersion"> | number
    stage?: EnumAnswerKeyStageFilter<"AnswerKeyVersion"> | $Enums.AnswerKeyStage
    keyItems?: JsonFilter<"AnswerKeyVersion">
    publishedAt?: DateTimeFilter<"AnswerKeyVersion"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
  }

  export type AnswerKeyVersionOrderByWithRelationInput = {
    id?: SortOrder
    shiftId?: SortOrder
    versionNo?: SortOrder
    stage?: SortOrder
    keyItems?: SortOrder
    publishedAt?: SortOrder
    evaluations?: SheetEvaluationOrderByRelationAggregateInput
  }

  export type AnswerKeyVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shiftId_versionNo?: AnswerKeyVersionShiftIdVersionNoCompoundUniqueInput
    AND?: AnswerKeyVersionWhereInput | AnswerKeyVersionWhereInput[]
    OR?: AnswerKeyVersionWhereInput[]
    NOT?: AnswerKeyVersionWhereInput | AnswerKeyVersionWhereInput[]
    shiftId?: IntFilter<"AnswerKeyVersion"> | number
    versionNo?: IntFilter<"AnswerKeyVersion"> | number
    stage?: EnumAnswerKeyStageFilter<"AnswerKeyVersion"> | $Enums.AnswerKeyStage
    keyItems?: JsonFilter<"AnswerKeyVersion">
    publishedAt?: DateTimeFilter<"AnswerKeyVersion"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
  }, "id" | "shiftId_versionNo">

  export type AnswerKeyVersionOrderByWithAggregationInput = {
    id?: SortOrder
    shiftId?: SortOrder
    versionNo?: SortOrder
    stage?: SortOrder
    keyItems?: SortOrder
    publishedAt?: SortOrder
    _count?: AnswerKeyVersionCountOrderByAggregateInput
    _avg?: AnswerKeyVersionAvgOrderByAggregateInput
    _max?: AnswerKeyVersionMaxOrderByAggregateInput
    _min?: AnswerKeyVersionMinOrderByAggregateInput
    _sum?: AnswerKeyVersionSumOrderByAggregateInput
  }

  export type AnswerKeyVersionScalarWhereWithAggregatesInput = {
    AND?: AnswerKeyVersionScalarWhereWithAggregatesInput | AnswerKeyVersionScalarWhereWithAggregatesInput[]
    OR?: AnswerKeyVersionScalarWhereWithAggregatesInput[]
    NOT?: AnswerKeyVersionScalarWhereWithAggregatesInput | AnswerKeyVersionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AnswerKeyVersion"> | string
    shiftId?: IntWithAggregatesFilter<"AnswerKeyVersion"> | number
    versionNo?: IntWithAggregatesFilter<"AnswerKeyVersion"> | number
    stage?: EnumAnswerKeyStageWithAggregatesFilter<"AnswerKeyVersion"> | $Enums.AnswerKeyStage
    keyItems?: JsonWithAggregatesFilter<"AnswerKeyVersion">
    publishedAt?: DateTimeWithAggregatesFilter<"AnswerKeyVersion"> | Date | string
  }

  export type ObjectionWhereInput = {
    AND?: ObjectionWhereInput | ObjectionWhereInput[]
    OR?: ObjectionWhereInput[]
    NOT?: ObjectionWhereInput | ObjectionWhereInput[]
    id?: UuidFilter<"Objection"> | string
    applicantId?: UuidFilter<"Objection"> | string
    shiftId?: IntFilter<"Objection"> | number
    questionNo?: IntFilter<"Objection"> | number
    keyVersionId?: UuidFilter<"Objection"> | string
    rationale?: StringFilter<"Objection"> | string
    paymentStatus?: StringFilter<"Objection"> | string
    resolution?: EnumObjectionResolutionFilter<"Objection"> | $Enums.ObjectionResolution
    resolvedAt?: DateTimeNullableFilter<"Objection"> | Date | string | null
    createdAt?: DateTimeFilter<"Objection"> | Date | string
  }

  export type ObjectionOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    questionNo?: SortOrder
    keyVersionId?: SortOrder
    rationale?: SortOrder
    paymentStatus?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type ObjectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId_shiftId_questionNo_keyVersionId?: ObjectionApplicantIdShiftIdQuestionNoKeyVersionIdCompoundUniqueInput
    AND?: ObjectionWhereInput | ObjectionWhereInput[]
    OR?: ObjectionWhereInput[]
    NOT?: ObjectionWhereInput | ObjectionWhereInput[]
    applicantId?: UuidFilter<"Objection"> | string
    shiftId?: IntFilter<"Objection"> | number
    questionNo?: IntFilter<"Objection"> | number
    keyVersionId?: UuidFilter<"Objection"> | string
    rationale?: StringFilter<"Objection"> | string
    paymentStatus?: StringFilter<"Objection"> | string
    resolution?: EnumObjectionResolutionFilter<"Objection"> | $Enums.ObjectionResolution
    resolvedAt?: DateTimeNullableFilter<"Objection"> | Date | string | null
    createdAt?: DateTimeFilter<"Objection"> | Date | string
  }, "id" | "applicantId_shiftId_questionNo_keyVersionId">

  export type ObjectionOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    questionNo?: SortOrder
    keyVersionId?: SortOrder
    rationale?: SortOrder
    paymentStatus?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ObjectionCountOrderByAggregateInput
    _avg?: ObjectionAvgOrderByAggregateInput
    _max?: ObjectionMaxOrderByAggregateInput
    _min?: ObjectionMinOrderByAggregateInput
    _sum?: ObjectionSumOrderByAggregateInput
  }

  export type ObjectionScalarWhereWithAggregatesInput = {
    AND?: ObjectionScalarWhereWithAggregatesInput | ObjectionScalarWhereWithAggregatesInput[]
    OR?: ObjectionScalarWhereWithAggregatesInput[]
    NOT?: ObjectionScalarWhereWithAggregatesInput | ObjectionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Objection"> | string
    applicantId?: UuidWithAggregatesFilter<"Objection"> | string
    shiftId?: IntWithAggregatesFilter<"Objection"> | number
    questionNo?: IntWithAggregatesFilter<"Objection"> | number
    keyVersionId?: UuidWithAggregatesFilter<"Objection"> | string
    rationale?: StringWithAggregatesFilter<"Objection"> | string
    paymentStatus?: StringWithAggregatesFilter<"Objection"> | string
    resolution?: EnumObjectionResolutionWithAggregatesFilter<"Objection"> | $Enums.ObjectionResolution
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"Objection"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Objection"> | Date | string
  }

  export type NormalisationVersionWhereInput = {
    AND?: NormalisationVersionWhereInput | NormalisationVersionWhereInput[]
    OR?: NormalisationVersionWhereInput[]
    NOT?: NormalisationVersionWhereInput | NormalisationVersionWhereInput[]
    id?: UuidFilter<"NormalisationVersion"> | string
    examCycle?: StringFilter<"NormalisationVersion"> | string
    versionNo?: IntFilter<"NormalisationVersion"> | number
    shiftStats?: JsonFilter<"NormalisationVersion">
    overallMean?: DecimalFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFilter<"NormalisationVersion"> | boolean
    createdAt?: DateTimeFilter<"NormalisationVersion"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
  }

  export type NormalisationVersionOrderByWithRelationInput = {
    id?: SortOrder
    examCycle?: SortOrder
    versionNo?: SortOrder
    shiftStats?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
    isFinal?: SortOrder
    createdAt?: SortOrder
    evaluations?: SheetEvaluationOrderByRelationAggregateInput
  }

  export type NormalisationVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    examCycle_versionNo?: NormalisationVersionExamCycleVersionNoCompoundUniqueInput
    AND?: NormalisationVersionWhereInput | NormalisationVersionWhereInput[]
    OR?: NormalisationVersionWhereInput[]
    NOT?: NormalisationVersionWhereInput | NormalisationVersionWhereInput[]
    examCycle?: StringFilter<"NormalisationVersion"> | string
    versionNo?: IntFilter<"NormalisationVersion"> | number
    shiftStats?: JsonFilter<"NormalisationVersion">
    overallMean?: DecimalFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFilter<"NormalisationVersion"> | boolean
    createdAt?: DateTimeFilter<"NormalisationVersion"> | Date | string
    evaluations?: SheetEvaluationListRelationFilter
  }, "id" | "examCycle_versionNo">

  export type NormalisationVersionOrderByWithAggregationInput = {
    id?: SortOrder
    examCycle?: SortOrder
    versionNo?: SortOrder
    shiftStats?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
    isFinal?: SortOrder
    createdAt?: SortOrder
    _count?: NormalisationVersionCountOrderByAggregateInput
    _avg?: NormalisationVersionAvgOrderByAggregateInput
    _max?: NormalisationVersionMaxOrderByAggregateInput
    _min?: NormalisationVersionMinOrderByAggregateInput
    _sum?: NormalisationVersionSumOrderByAggregateInput
  }

  export type NormalisationVersionScalarWhereWithAggregatesInput = {
    AND?: NormalisationVersionScalarWhereWithAggregatesInput | NormalisationVersionScalarWhereWithAggregatesInput[]
    OR?: NormalisationVersionScalarWhereWithAggregatesInput[]
    NOT?: NormalisationVersionScalarWhereWithAggregatesInput | NormalisationVersionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"NormalisationVersion"> | string
    examCycle?: StringWithAggregatesFilter<"NormalisationVersion"> | string
    versionNo?: IntWithAggregatesFilter<"NormalisationVersion"> | number
    shiftStats?: JsonWithAggregatesFilter<"NormalisationVersion">
    overallMean?: DecimalWithAggregatesFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalWithAggregatesFilter<"NormalisationVersion"> | Decimal | DecimalJsLike | number | string
    isFinal?: BoolWithAggregatesFilter<"NormalisationVersion"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"NormalisationVersion"> | Date | string
  }

  export type SheetEvaluationWhereInput = {
    AND?: SheetEvaluationWhereInput | SheetEvaluationWhereInput[]
    OR?: SheetEvaluationWhereInput[]
    NOT?: SheetEvaluationWhereInput | SheetEvaluationWhereInput[]
    id?: UuidFilter<"SheetEvaluation"> | string
    sheetId?: UuidFilter<"SheetEvaluation"> | string
    answerKeyVersionId?: UuidFilter<"SheetEvaluation"> | string
    normalisationVersionId?: UuidNullableFilter<"SheetEvaluation"> | string | null
    rawScore?: DecimalFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string
    normalisedScore?: DecimalNullableFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFilter<"SheetEvaluation"> | number
    wrongCount?: IntFilter<"SheetEvaluation"> | number
    blankCount?: IntFilter<"SheetEvaluation"> | number
    questionBreakdown?: JsonFilter<"SheetEvaluation">
    isCurrent?: BoolFilter<"SheetEvaluation"> | boolean
    createdAt?: DateTimeFilter<"SheetEvaluation"> | Date | string
    sheet?: XOR<AnswerSheetScalarRelationFilter, AnswerSheetWhereInput>
    answerKeyVersion?: XOR<AnswerKeyVersionScalarRelationFilter, AnswerKeyVersionWhereInput>
    normalisationVersion?: XOR<NormalisationVersionNullableScalarRelationFilter, NormalisationVersionWhereInput> | null
  }

  export type SheetEvaluationOrderByWithRelationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    answerKeyVersionId?: SortOrder
    normalisationVersionId?: SortOrderInput | SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrderInput | SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
    questionBreakdown?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
    sheet?: AnswerSheetOrderByWithRelationInput
    answerKeyVersion?: AnswerKeyVersionOrderByWithRelationInput
    normalisationVersion?: NormalisationVersionOrderByWithRelationInput
  }

  export type SheetEvaluationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sheetId_answerKeyVersionId_normalisationVersionId?: SheetEvaluationSheetIdAnswerKeyVersionIdNormalisationVersionIdCompoundUniqueInput
    AND?: SheetEvaluationWhereInput | SheetEvaluationWhereInput[]
    OR?: SheetEvaluationWhereInput[]
    NOT?: SheetEvaluationWhereInput | SheetEvaluationWhereInput[]
    sheetId?: UuidFilter<"SheetEvaluation"> | string
    answerKeyVersionId?: UuidFilter<"SheetEvaluation"> | string
    normalisationVersionId?: UuidNullableFilter<"SheetEvaluation"> | string | null
    rawScore?: DecimalFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string
    normalisedScore?: DecimalNullableFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFilter<"SheetEvaluation"> | number
    wrongCount?: IntFilter<"SheetEvaluation"> | number
    blankCount?: IntFilter<"SheetEvaluation"> | number
    questionBreakdown?: JsonFilter<"SheetEvaluation">
    isCurrent?: BoolFilter<"SheetEvaluation"> | boolean
    createdAt?: DateTimeFilter<"SheetEvaluation"> | Date | string
    sheet?: XOR<AnswerSheetScalarRelationFilter, AnswerSheetWhereInput>
    answerKeyVersion?: XOR<AnswerKeyVersionScalarRelationFilter, AnswerKeyVersionWhereInput>
    normalisationVersion?: XOR<NormalisationVersionNullableScalarRelationFilter, NormalisationVersionWhereInput> | null
  }, "id" | "sheetId_answerKeyVersionId_normalisationVersionId">

  export type SheetEvaluationOrderByWithAggregationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    answerKeyVersionId?: SortOrder
    normalisationVersionId?: SortOrderInput | SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrderInput | SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
    questionBreakdown?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
    _count?: SheetEvaluationCountOrderByAggregateInput
    _avg?: SheetEvaluationAvgOrderByAggregateInput
    _max?: SheetEvaluationMaxOrderByAggregateInput
    _min?: SheetEvaluationMinOrderByAggregateInput
    _sum?: SheetEvaluationSumOrderByAggregateInput
  }

  export type SheetEvaluationScalarWhereWithAggregatesInput = {
    AND?: SheetEvaluationScalarWhereWithAggregatesInput | SheetEvaluationScalarWhereWithAggregatesInput[]
    OR?: SheetEvaluationScalarWhereWithAggregatesInput[]
    NOT?: SheetEvaluationScalarWhereWithAggregatesInput | SheetEvaluationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SheetEvaluation"> | string
    sheetId?: UuidWithAggregatesFilter<"SheetEvaluation"> | string
    answerKeyVersionId?: UuidWithAggregatesFilter<"SheetEvaluation"> | string
    normalisationVersionId?: UuidNullableWithAggregatesFilter<"SheetEvaluation"> | string | null
    rawScore?: DecimalWithAggregatesFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string
    normalisedScore?: DecimalNullableWithAggregatesFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntWithAggregatesFilter<"SheetEvaluation"> | number
    wrongCount?: IntWithAggregatesFilter<"SheetEvaluation"> | number
    blankCount?: IntWithAggregatesFilter<"SheetEvaluation"> | number
    questionBreakdown?: JsonWithAggregatesFilter<"SheetEvaluation">
    isCurrent?: BoolWithAggregatesFilter<"SheetEvaluation"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SheetEvaluation"> | Date | string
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

  export type UploadSessionCreateInput = {
    id?: string
    hubId: string
    batchChecksum: string
    totalChunks: number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: $Enums.UploadSessionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UploadSessionUncheckedCreateInput = {
    id?: string
    hubId: string
    batchChecksum: string
    totalChunks: number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: $Enums.UploadSessionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UploadSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchChecksum?: StringFieldUpdateOperationsInput | string
    totalChunks?: IntFieldUpdateOperationsInput | number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: EnumUploadSessionStatusFieldUpdateOperationsInput | $Enums.UploadSessionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UploadSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchChecksum?: StringFieldUpdateOperationsInput | string
    totalChunks?: IntFieldUpdateOperationsInput | number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: EnumUploadSessionStatusFieldUpdateOperationsInput | $Enums.UploadSessionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UploadSessionCreateManyInput = {
    id?: string
    hubId: string
    batchChecksum: string
    totalChunks: number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: $Enums.UploadSessionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UploadSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchChecksum?: StringFieldUpdateOperationsInput | string
    totalChunks?: IntFieldUpdateOperationsInput | number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: EnumUploadSessionStatusFieldUpdateOperationsInput | $Enums.UploadSessionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UploadSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchChecksum?: StringFieldUpdateOperationsInput | string
    totalChunks?: IntFieldUpdateOperationsInput | number
    receivedChunksJson?: JsonNullValueInput | InputJsonValue
    status?: EnumUploadSessionStatusFieldUpdateOperationsInput | $Enums.UploadSessionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    evaluations?: SheetEvaluationCreateNestedManyWithoutSheetInput
    manualReview?: ManualReviewTaskCreateNestedOneWithoutSheetInput
  }

  export type AnswerSheetUncheckedCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    evaluations?: SheetEvaluationUncheckedCreateNestedManyWithoutSheetInput
    manualReview?: ManualReviewTaskUncheckedCreateNestedOneWithoutSheetInput
  }

  export type AnswerSheetUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUpdateManyWithoutSheetNestedInput
    manualReview?: ManualReviewTaskUpdateOneWithoutSheetNestedInput
  }

  export type AnswerSheetUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUncheckedUpdateManyWithoutSheetNestedInput
    manualReview?: ManualReviewTaskUncheckedUpdateOneWithoutSheetNestedInput
  }

  export type AnswerSheetCreateManyInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type AnswerSheetUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManualReviewTaskCreateInput = {
    id?: string
    reason: string
    assignedTo?: string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: $Enums.ReviewDisposition
    resolvedAt?: Date | string | null
    sheet: AnswerSheetCreateNestedOneWithoutManualReviewInput
  }

  export type ManualReviewTaskUncheckedCreateInput = {
    id?: string
    sheetId: string
    reason: string
    assignedTo?: string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: $Enums.ReviewDisposition
    resolvedAt?: Date | string | null
  }

  export type ManualReviewTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sheet?: AnswerSheetUpdateOneRequiredWithoutManualReviewNestedInput
  }

  export type ManualReviewTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ManualReviewTaskCreateManyInput = {
    id?: string
    sheetId: string
    reason: string
    assignedTo?: string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: $Enums.ReviewDisposition
    resolvedAt?: Date | string | null
  }

  export type ManualReviewTaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ManualReviewTaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CorruptSheetQuarantineCreateInput = {
    id?: string
    hubId: string
    batchId: string
    objectKey: string
    errorReason: string
    resolved?: boolean
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CorruptSheetQuarantineUncheckedCreateInput = {
    id?: string
    hubId: string
    batchId: string
    objectKey: string
    errorReason: string
    resolved?: boolean
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CorruptSheetQuarantineUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    errorReason?: StringFieldUpdateOperationsInput | string
    resolved?: BoolFieldUpdateOperationsInput | boolean
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CorruptSheetQuarantineUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    errorReason?: StringFieldUpdateOperationsInput | string
    resolved?: BoolFieldUpdateOperationsInput | boolean
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CorruptSheetQuarantineCreateManyInput = {
    id?: string
    hubId: string
    batchId: string
    objectKey: string
    errorReason: string
    resolved?: boolean
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CorruptSheetQuarantineUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    errorReason?: StringFieldUpdateOperationsInput | string
    resolved?: BoolFieldUpdateOperationsInput | boolean
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CorruptSheetQuarantineUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    hubId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    errorReason?: StringFieldUpdateOperationsInput | string
    resolved?: BoolFieldUpdateOperationsInput | boolean
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceRecordCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    centreId: string
    status: $Enums.AttendanceStatus
    markedAt: Date | string
    syncedAt?: Date | string
  }

  export type AttendanceRecordUncheckedCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    centreId: string
    status: $Enums.AttendanceStatus
    markedAt: Date | string
    syncedAt?: Date | string
  }

  export type AttendanceRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    centreId?: StringFieldUpdateOperationsInput | string
    status?: EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus
    markedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    syncedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    centreId?: StringFieldUpdateOperationsInput | string
    status?: EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus
    markedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    syncedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceRecordCreateManyInput = {
    id?: string
    applicantId: string
    shiftId: number
    centreId: string
    status: $Enums.AttendanceStatus
    markedAt: Date | string
    syncedAt?: Date | string
  }

  export type AttendanceRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    centreId?: StringFieldUpdateOperationsInput | string
    status?: EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus
    markedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    syncedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    centreId?: StringFieldUpdateOperationsInput | string
    status?: EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus
    markedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    syncedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerKeyVersionCreateInput = {
    id?: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonNullValueInput | InputJsonValue
    publishedAt?: Date | string
    evaluations?: SheetEvaluationCreateNestedManyWithoutAnswerKeyVersionInput
  }

  export type AnswerKeyVersionUncheckedCreateInput = {
    id?: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonNullValueInput | InputJsonValue
    publishedAt?: Date | string
    evaluations?: SheetEvaluationUncheckedCreateNestedManyWithoutAnswerKeyVersionInput
  }

  export type AnswerKeyVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUpdateManyWithoutAnswerKeyVersionNestedInput
  }

  export type AnswerKeyVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUncheckedUpdateManyWithoutAnswerKeyVersionNestedInput
  }

  export type AnswerKeyVersionCreateManyInput = {
    id?: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonNullValueInput | InputJsonValue
    publishedAt?: Date | string
  }

  export type AnswerKeyVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerKeyVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ObjectionCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    questionNo: number
    keyVersionId: string
    rationale: string
    paymentStatus?: string
    resolution?: $Enums.ObjectionResolution
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ObjectionUncheckedCreateInput = {
    id?: string
    applicantId: string
    shiftId: number
    questionNo: number
    keyVersionId: string
    rationale: string
    paymentStatus?: string
    resolution?: $Enums.ObjectionResolution
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ObjectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    questionNo?: IntFieldUpdateOperationsInput | number
    keyVersionId?: StringFieldUpdateOperationsInput | string
    rationale?: StringFieldUpdateOperationsInput | string
    paymentStatus?: StringFieldUpdateOperationsInput | string
    resolution?: EnumObjectionResolutionFieldUpdateOperationsInput | $Enums.ObjectionResolution
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ObjectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    questionNo?: IntFieldUpdateOperationsInput | number
    keyVersionId?: StringFieldUpdateOperationsInput | string
    rationale?: StringFieldUpdateOperationsInput | string
    paymentStatus?: StringFieldUpdateOperationsInput | string
    resolution?: EnumObjectionResolutionFieldUpdateOperationsInput | $Enums.ObjectionResolution
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ObjectionCreateManyInput = {
    id?: string
    applicantId: string
    shiftId: number
    questionNo: number
    keyVersionId: string
    rationale: string
    paymentStatus?: string
    resolution?: $Enums.ObjectionResolution
    resolvedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ObjectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    questionNo?: IntFieldUpdateOperationsInput | number
    keyVersionId?: StringFieldUpdateOperationsInput | string
    rationale?: StringFieldUpdateOperationsInput | string
    paymentStatus?: StringFieldUpdateOperationsInput | string
    resolution?: EnumObjectionResolutionFieldUpdateOperationsInput | $Enums.ObjectionResolution
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ObjectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    questionNo?: IntFieldUpdateOperationsInput | number
    keyVersionId?: StringFieldUpdateOperationsInput | string
    rationale?: StringFieldUpdateOperationsInput | string
    paymentStatus?: StringFieldUpdateOperationsInput | string
    resolution?: EnumObjectionResolutionFieldUpdateOperationsInput | $Enums.ObjectionResolution
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NormalisationVersionCreateInput = {
    id?: string
    examCycle: string
    versionNo: number
    shiftStats: JsonNullValueInput | InputJsonValue
    overallMean: Decimal | DecimalJsLike | number | string
    overallSd: Decimal | DecimalJsLike | number | string
    isFinal?: boolean
    createdAt?: Date | string
    evaluations?: SheetEvaluationCreateNestedManyWithoutNormalisationVersionInput
  }

  export type NormalisationVersionUncheckedCreateInput = {
    id?: string
    examCycle: string
    versionNo: number
    shiftStats: JsonNullValueInput | InputJsonValue
    overallMean: Decimal | DecimalJsLike | number | string
    overallSd: Decimal | DecimalJsLike | number | string
    isFinal?: boolean
    createdAt?: Date | string
    evaluations?: SheetEvaluationUncheckedCreateNestedManyWithoutNormalisationVersionInput
  }

  export type NormalisationVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUpdateManyWithoutNormalisationVersionNestedInput
  }

  export type NormalisationVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUncheckedUpdateManyWithoutNormalisationVersionNestedInput
  }

  export type NormalisationVersionCreateManyInput = {
    id?: string
    examCycle: string
    versionNo: number
    shiftStats: JsonNullValueInput | InputJsonValue
    overallMean: Decimal | DecimalJsLike | number | string
    overallSd: Decimal | DecimalJsLike | number | string
    isFinal?: boolean
    createdAt?: Date | string
  }

  export type NormalisationVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NormalisationVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationCreateInput = {
    id?: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
    sheet: AnswerSheetCreateNestedOneWithoutEvaluationsInput
    answerKeyVersion: AnswerKeyVersionCreateNestedOneWithoutEvaluationsInput
    normalisationVersion?: NormalisationVersionCreateNestedOneWithoutEvaluationsInput
  }

  export type SheetEvaluationUncheckedCreateInput = {
    id?: string
    sheetId: string
    answerKeyVersionId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheet?: AnswerSheetUpdateOneRequiredWithoutEvaluationsNestedInput
    answerKeyVersion?: AnswerKeyVersionUpdateOneRequiredWithoutEvaluationsNestedInput
    normalisationVersion?: NormalisationVersionUpdateOneWithoutEvaluationsNestedInput
  }

  export type SheetEvaluationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationCreateManyInput = {
    id?: string
    sheetId: string
    answerKeyVersionId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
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

  export type EnumUploadSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UploadSessionStatus | EnumUploadSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUploadSessionStatusFilter<$PrismaModel> | $Enums.UploadSessionStatus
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

  export type UploadSessionHubIdBatchChecksumCompoundUniqueInput = {
    hubId: string
    batchChecksum: string
  }

  export type UploadSessionCountOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchChecksum?: SortOrder
    totalChunks?: SortOrder
    receivedChunksJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UploadSessionAvgOrderByAggregateInput = {
    totalChunks?: SortOrder
  }

  export type UploadSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchChecksum?: SortOrder
    totalChunks?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UploadSessionMinOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchChecksum?: SortOrder
    totalChunks?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UploadSessionSumOrderByAggregateInput = {
    totalChunks?: SortOrder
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

  export type EnumUploadSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UploadSessionStatus | EnumUploadSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUploadSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.UploadSessionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUploadSessionStatusFilter<$PrismaModel>
    _max?: NestedEnumUploadSessionStatusFilter<$PrismaModel>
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

  export type EnumSheetIngestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetIngestStatus | EnumSheetIngestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetIngestStatusFilter<$PrismaModel> | $Enums.SheetIngestStatus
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

  export type SheetEvaluationListRelationFilter = {
    every?: SheetEvaluationWhereInput
    some?: SheetEvaluationWhereInput
    none?: SheetEvaluationWhereInput
  }

  export type ManualReviewTaskNullableScalarRelationFilter = {
    is?: ManualReviewTaskWhereInput | null
    isNot?: ManualReviewTaskWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SheetEvaluationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnswerSheetApplicantIdShiftIdCompoundUniqueInput = {
    applicantId: string
    shiftId: number
  }

  export type AnswerSheetCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    barcode?: SortOrder
    objectKey?: SortOrder
    imageSha256?: SortOrder
    ingestStatus?: SortOrder
    parsedResponses?: SortOrder
    dispositionReason?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerSheetAvgOrderByAggregateInput = {
    shiftId?: SortOrder
  }

  export type AnswerSheetMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    barcode?: SortOrder
    objectKey?: SortOrder
    imageSha256?: SortOrder
    ingestStatus?: SortOrder
    dispositionReason?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerSheetMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    barcode?: SortOrder
    objectKey?: SortOrder
    imageSha256?: SortOrder
    ingestStatus?: SortOrder
    dispositionReason?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerSheetSumOrderByAggregateInput = {
    shiftId?: SortOrder
  }

  export type EnumSheetIngestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetIngestStatus | EnumSheetIngestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetIngestStatusWithAggregatesFilter<$PrismaModel> | $Enums.SheetIngestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSheetIngestStatusFilter<$PrismaModel>
    _max?: NestedEnumSheetIngestStatusFilter<$PrismaModel>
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

  export type EnumReviewDispositionFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewDisposition | EnumReviewDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewDispositionFilter<$PrismaModel> | $Enums.ReviewDisposition
  }

  export type AnswerSheetScalarRelationFilter = {
    is?: AnswerSheetWhereInput
    isNot?: AnswerSheetWhereInput
  }

  export type ManualReviewTaskCountOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    reason?: SortOrder
    assignedTo?: SortOrder
    resolvedResponses?: SortOrder
    disposition?: SortOrder
    resolvedAt?: SortOrder
  }

  export type ManualReviewTaskMaxOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    reason?: SortOrder
    assignedTo?: SortOrder
    disposition?: SortOrder
    resolvedAt?: SortOrder
  }

  export type ManualReviewTaskMinOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    reason?: SortOrder
    assignedTo?: SortOrder
    disposition?: SortOrder
    resolvedAt?: SortOrder
  }

  export type EnumReviewDispositionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewDisposition | EnumReviewDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewDispositionWithAggregatesFilter<$PrismaModel> | $Enums.ReviewDisposition
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReviewDispositionFilter<$PrismaModel>
    _max?: NestedEnumReviewDispositionFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type CorruptSheetQuarantineCountOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchId?: SortOrder
    objectKey?: SortOrder
    errorReason?: SortOrder
    resolved?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type CorruptSheetQuarantineMaxOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchId?: SortOrder
    objectKey?: SortOrder
    errorReason?: SortOrder
    resolved?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type CorruptSheetQuarantineMinOrderByAggregateInput = {
    id?: SortOrder
    hubId?: SortOrder
    batchId?: SortOrder
    objectKey?: SortOrder
    errorReason?: SortOrder
    resolved?: SortOrder
    operatorId?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumAttendanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | EnumAttendanceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttendanceStatusFilter<$PrismaModel> | $Enums.AttendanceStatus
  }

  export type AttendanceRecordApplicantIdShiftIdCompoundUniqueInput = {
    applicantId: string
    shiftId: number
  }

  export type AttendanceRecordCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    centreId?: SortOrder
    status?: SortOrder
    markedAt?: SortOrder
    syncedAt?: SortOrder
  }

  export type AttendanceRecordAvgOrderByAggregateInput = {
    shiftId?: SortOrder
  }

  export type AttendanceRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    centreId?: SortOrder
    status?: SortOrder
    markedAt?: SortOrder
    syncedAt?: SortOrder
  }

  export type AttendanceRecordMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    centreId?: SortOrder
    status?: SortOrder
    markedAt?: SortOrder
    syncedAt?: SortOrder
  }

  export type AttendanceRecordSumOrderByAggregateInput = {
    shiftId?: SortOrder
  }

  export type EnumAttendanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | EnumAttendanceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttendanceStatusFilter<$PrismaModel>
    _max?: NestedEnumAttendanceStatusFilter<$PrismaModel>
  }

  export type EnumAnswerKeyStageFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerKeyStage | EnumAnswerKeyStageFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerKeyStageFilter<$PrismaModel> | $Enums.AnswerKeyStage
  }

  export type AnswerKeyVersionShiftIdVersionNoCompoundUniqueInput = {
    shiftId: number
    versionNo: number
  }

  export type AnswerKeyVersionCountOrderByAggregateInput = {
    id?: SortOrder
    shiftId?: SortOrder
    versionNo?: SortOrder
    stage?: SortOrder
    keyItems?: SortOrder
    publishedAt?: SortOrder
  }

  export type AnswerKeyVersionAvgOrderByAggregateInput = {
    shiftId?: SortOrder
    versionNo?: SortOrder
  }

  export type AnswerKeyVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    shiftId?: SortOrder
    versionNo?: SortOrder
    stage?: SortOrder
    publishedAt?: SortOrder
  }

  export type AnswerKeyVersionMinOrderByAggregateInput = {
    id?: SortOrder
    shiftId?: SortOrder
    versionNo?: SortOrder
    stage?: SortOrder
    publishedAt?: SortOrder
  }

  export type AnswerKeyVersionSumOrderByAggregateInput = {
    shiftId?: SortOrder
    versionNo?: SortOrder
  }

  export type EnumAnswerKeyStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerKeyStage | EnumAnswerKeyStageFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerKeyStageWithAggregatesFilter<$PrismaModel> | $Enums.AnswerKeyStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAnswerKeyStageFilter<$PrismaModel>
    _max?: NestedEnumAnswerKeyStageFilter<$PrismaModel>
  }

  export type EnumObjectionResolutionFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectionResolution | EnumObjectionResolutionFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectionResolutionFilter<$PrismaModel> | $Enums.ObjectionResolution
  }

  export type ObjectionApplicantIdShiftIdQuestionNoKeyVersionIdCompoundUniqueInput = {
    applicantId: string
    shiftId: number
    questionNo: number
    keyVersionId: string
  }

  export type ObjectionCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    questionNo?: SortOrder
    keyVersionId?: SortOrder
    rationale?: SortOrder
    paymentStatus?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ObjectionAvgOrderByAggregateInput = {
    shiftId?: SortOrder
    questionNo?: SortOrder
  }

  export type ObjectionMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    questionNo?: SortOrder
    keyVersionId?: SortOrder
    rationale?: SortOrder
    paymentStatus?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ObjectionMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    shiftId?: SortOrder
    questionNo?: SortOrder
    keyVersionId?: SortOrder
    rationale?: SortOrder
    paymentStatus?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ObjectionSumOrderByAggregateInput = {
    shiftId?: SortOrder
    questionNo?: SortOrder
  }

  export type EnumObjectionResolutionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectionResolution | EnumObjectionResolutionFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectionResolutionWithAggregatesFilter<$PrismaModel> | $Enums.ObjectionResolution
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObjectionResolutionFilter<$PrismaModel>
    _max?: NestedEnumObjectionResolutionFilter<$PrismaModel>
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

  export type NormalisationVersionExamCycleVersionNoCompoundUniqueInput = {
    examCycle: string
    versionNo: number
  }

  export type NormalisationVersionCountOrderByAggregateInput = {
    id?: SortOrder
    examCycle?: SortOrder
    versionNo?: SortOrder
    shiftStats?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
    isFinal?: SortOrder
    createdAt?: SortOrder
  }

  export type NormalisationVersionAvgOrderByAggregateInput = {
    versionNo?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
  }

  export type NormalisationVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    examCycle?: SortOrder
    versionNo?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
    isFinal?: SortOrder
    createdAt?: SortOrder
  }

  export type NormalisationVersionMinOrderByAggregateInput = {
    id?: SortOrder
    examCycle?: SortOrder
    versionNo?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
    isFinal?: SortOrder
    createdAt?: SortOrder
  }

  export type NormalisationVersionSumOrderByAggregateInput = {
    versionNo?: SortOrder
    overallMean?: SortOrder
    overallSd?: SortOrder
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

  export type AnswerKeyVersionScalarRelationFilter = {
    is?: AnswerKeyVersionWhereInput
    isNot?: AnswerKeyVersionWhereInput
  }

  export type NormalisationVersionNullableScalarRelationFilter = {
    is?: NormalisationVersionWhereInput | null
    isNot?: NormalisationVersionWhereInput | null
  }

  export type SheetEvaluationSheetIdAnswerKeyVersionIdNormalisationVersionIdCompoundUniqueInput = {
    sheetId: string
    answerKeyVersionId: string
    normalisationVersionId: string
  }

  export type SheetEvaluationCountOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    answerKeyVersionId?: SortOrder
    normalisationVersionId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
    questionBreakdown?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
  }

  export type SheetEvaluationAvgOrderByAggregateInput = {
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
  }

  export type SheetEvaluationMaxOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    answerKeyVersionId?: SortOrder
    normalisationVersionId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
  }

  export type SheetEvaluationMinOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    answerKeyVersionId?: SortOrder
    normalisationVersionId?: SortOrder
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
  }

  export type SheetEvaluationSumOrderByAggregateInput = {
    rawScore?: SortOrder
    normalisedScore?: SortOrder
    correctCount?: SortOrder
    wrongCount?: SortOrder
    blankCount?: SortOrder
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

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumUploadSessionStatusFieldUpdateOperationsInput = {
    set?: $Enums.UploadSessionStatus
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SheetEvaluationCreateNestedManyWithoutSheetInput = {
    create?: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput> | SheetEvaluationCreateWithoutSheetInput[] | SheetEvaluationUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutSheetInput | SheetEvaluationCreateOrConnectWithoutSheetInput[]
    createMany?: SheetEvaluationCreateManySheetInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type ManualReviewTaskCreateNestedOneWithoutSheetInput = {
    create?: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
    connectOrCreate?: ManualReviewTaskCreateOrConnectWithoutSheetInput
    connect?: ManualReviewTaskWhereUniqueInput
  }

  export type SheetEvaluationUncheckedCreateNestedManyWithoutSheetInput = {
    create?: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput> | SheetEvaluationCreateWithoutSheetInput[] | SheetEvaluationUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutSheetInput | SheetEvaluationCreateOrConnectWithoutSheetInput[]
    createMany?: SheetEvaluationCreateManySheetInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type ManualReviewTaskUncheckedCreateNestedOneWithoutSheetInput = {
    create?: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
    connectOrCreate?: ManualReviewTaskCreateOrConnectWithoutSheetInput
    connect?: ManualReviewTaskWhereUniqueInput
  }

  export type EnumSheetIngestStatusFieldUpdateOperationsInput = {
    set?: $Enums.SheetIngestStatus
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type SheetEvaluationUpdateManyWithoutSheetNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput> | SheetEvaluationCreateWithoutSheetInput[] | SheetEvaluationUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutSheetInput | SheetEvaluationCreateOrConnectWithoutSheetInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutSheetInput | SheetEvaluationUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: SheetEvaluationCreateManySheetInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutSheetInput | SheetEvaluationUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutSheetInput | SheetEvaluationUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type ManualReviewTaskUpdateOneWithoutSheetNestedInput = {
    create?: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
    connectOrCreate?: ManualReviewTaskCreateOrConnectWithoutSheetInput
    upsert?: ManualReviewTaskUpsertWithoutSheetInput
    disconnect?: ManualReviewTaskWhereInput | boolean
    delete?: ManualReviewTaskWhereInput | boolean
    connect?: ManualReviewTaskWhereUniqueInput
    update?: XOR<XOR<ManualReviewTaskUpdateToOneWithWhereWithoutSheetInput, ManualReviewTaskUpdateWithoutSheetInput>, ManualReviewTaskUncheckedUpdateWithoutSheetInput>
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutSheetNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput> | SheetEvaluationCreateWithoutSheetInput[] | SheetEvaluationUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutSheetInput | SheetEvaluationCreateOrConnectWithoutSheetInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutSheetInput | SheetEvaluationUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: SheetEvaluationCreateManySheetInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutSheetInput | SheetEvaluationUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutSheetInput | SheetEvaluationUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type ManualReviewTaskUncheckedUpdateOneWithoutSheetNestedInput = {
    create?: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
    connectOrCreate?: ManualReviewTaskCreateOrConnectWithoutSheetInput
    upsert?: ManualReviewTaskUpsertWithoutSheetInput
    disconnect?: ManualReviewTaskWhereInput | boolean
    delete?: ManualReviewTaskWhereInput | boolean
    connect?: ManualReviewTaskWhereUniqueInput
    update?: XOR<XOR<ManualReviewTaskUpdateToOneWithWhereWithoutSheetInput, ManualReviewTaskUpdateWithoutSheetInput>, ManualReviewTaskUncheckedUpdateWithoutSheetInput>
  }

  export type AnswerSheetCreateNestedOneWithoutManualReviewInput = {
    create?: XOR<AnswerSheetCreateWithoutManualReviewInput, AnswerSheetUncheckedCreateWithoutManualReviewInput>
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutManualReviewInput
    connect?: AnswerSheetWhereUniqueInput
  }

  export type EnumReviewDispositionFieldUpdateOperationsInput = {
    set?: $Enums.ReviewDisposition
  }

  export type AnswerSheetUpdateOneRequiredWithoutManualReviewNestedInput = {
    create?: XOR<AnswerSheetCreateWithoutManualReviewInput, AnswerSheetUncheckedCreateWithoutManualReviewInput>
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutManualReviewInput
    upsert?: AnswerSheetUpsertWithoutManualReviewInput
    connect?: AnswerSheetWhereUniqueInput
    update?: XOR<XOR<AnswerSheetUpdateToOneWithWhereWithoutManualReviewInput, AnswerSheetUpdateWithoutManualReviewInput>, AnswerSheetUncheckedUpdateWithoutManualReviewInput>
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumAttendanceStatusFieldUpdateOperationsInput = {
    set?: $Enums.AttendanceStatus
  }

  export type SheetEvaluationCreateNestedManyWithoutAnswerKeyVersionInput = {
    create?: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput> | SheetEvaluationCreateWithoutAnswerKeyVersionInput[] | SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput | SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput[]
    createMany?: SheetEvaluationCreateManyAnswerKeyVersionInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type SheetEvaluationUncheckedCreateNestedManyWithoutAnswerKeyVersionInput = {
    create?: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput> | SheetEvaluationCreateWithoutAnswerKeyVersionInput[] | SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput | SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput[]
    createMany?: SheetEvaluationCreateManyAnswerKeyVersionInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type EnumAnswerKeyStageFieldUpdateOperationsInput = {
    set?: $Enums.AnswerKeyStage
  }

  export type SheetEvaluationUpdateManyWithoutAnswerKeyVersionNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput> | SheetEvaluationCreateWithoutAnswerKeyVersionInput[] | SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput | SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutAnswerKeyVersionInput | SheetEvaluationUpsertWithWhereUniqueWithoutAnswerKeyVersionInput[]
    createMany?: SheetEvaluationCreateManyAnswerKeyVersionInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutAnswerKeyVersionInput | SheetEvaluationUpdateWithWhereUniqueWithoutAnswerKeyVersionInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutAnswerKeyVersionInput | SheetEvaluationUpdateManyWithWhereWithoutAnswerKeyVersionInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutAnswerKeyVersionNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput> | SheetEvaluationCreateWithoutAnswerKeyVersionInput[] | SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput | SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutAnswerKeyVersionInput | SheetEvaluationUpsertWithWhereUniqueWithoutAnswerKeyVersionInput[]
    createMany?: SheetEvaluationCreateManyAnswerKeyVersionInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutAnswerKeyVersionInput | SheetEvaluationUpdateWithWhereUniqueWithoutAnswerKeyVersionInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutAnswerKeyVersionInput | SheetEvaluationUpdateManyWithWhereWithoutAnswerKeyVersionInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type EnumObjectionResolutionFieldUpdateOperationsInput = {
    set?: $Enums.ObjectionResolution
  }

  export type SheetEvaluationCreateNestedManyWithoutNormalisationVersionInput = {
    create?: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput> | SheetEvaluationCreateWithoutNormalisationVersionInput[] | SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput | SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput[]
    createMany?: SheetEvaluationCreateManyNormalisationVersionInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type SheetEvaluationUncheckedCreateNestedManyWithoutNormalisationVersionInput = {
    create?: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput> | SheetEvaluationCreateWithoutNormalisationVersionInput[] | SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput | SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput[]
    createMany?: SheetEvaluationCreateManyNormalisationVersionInputEnvelope
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type SheetEvaluationUpdateManyWithoutNormalisationVersionNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput> | SheetEvaluationCreateWithoutNormalisationVersionInput[] | SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput | SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutNormalisationVersionInput | SheetEvaluationUpsertWithWhereUniqueWithoutNormalisationVersionInput[]
    createMany?: SheetEvaluationCreateManyNormalisationVersionInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutNormalisationVersionInput | SheetEvaluationUpdateWithWhereUniqueWithoutNormalisationVersionInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutNormalisationVersionInput | SheetEvaluationUpdateManyWithWhereWithoutNormalisationVersionInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutNormalisationVersionNestedInput = {
    create?: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput> | SheetEvaluationCreateWithoutNormalisationVersionInput[] | SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput[]
    connectOrCreate?: SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput | SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput[]
    upsert?: SheetEvaluationUpsertWithWhereUniqueWithoutNormalisationVersionInput | SheetEvaluationUpsertWithWhereUniqueWithoutNormalisationVersionInput[]
    createMany?: SheetEvaluationCreateManyNormalisationVersionInputEnvelope
    set?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    disconnect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    delete?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    connect?: SheetEvaluationWhereUniqueInput | SheetEvaluationWhereUniqueInput[]
    update?: SheetEvaluationUpdateWithWhereUniqueWithoutNormalisationVersionInput | SheetEvaluationUpdateWithWhereUniqueWithoutNormalisationVersionInput[]
    updateMany?: SheetEvaluationUpdateManyWithWhereWithoutNormalisationVersionInput | SheetEvaluationUpdateManyWithWhereWithoutNormalisationVersionInput[]
    deleteMany?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
  }

  export type AnswerSheetCreateNestedOneWithoutEvaluationsInput = {
    create?: XOR<AnswerSheetCreateWithoutEvaluationsInput, AnswerSheetUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutEvaluationsInput
    connect?: AnswerSheetWhereUniqueInput
  }

  export type AnswerKeyVersionCreateNestedOneWithoutEvaluationsInput = {
    create?: XOR<AnswerKeyVersionCreateWithoutEvaluationsInput, AnswerKeyVersionUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: AnswerKeyVersionCreateOrConnectWithoutEvaluationsInput
    connect?: AnswerKeyVersionWhereUniqueInput
  }

  export type NormalisationVersionCreateNestedOneWithoutEvaluationsInput = {
    create?: XOR<NormalisationVersionCreateWithoutEvaluationsInput, NormalisationVersionUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: NormalisationVersionCreateOrConnectWithoutEvaluationsInput
    connect?: NormalisationVersionWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type AnswerSheetUpdateOneRequiredWithoutEvaluationsNestedInput = {
    create?: XOR<AnswerSheetCreateWithoutEvaluationsInput, AnswerSheetUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutEvaluationsInput
    upsert?: AnswerSheetUpsertWithoutEvaluationsInput
    connect?: AnswerSheetWhereUniqueInput
    update?: XOR<XOR<AnswerSheetUpdateToOneWithWhereWithoutEvaluationsInput, AnswerSheetUpdateWithoutEvaluationsInput>, AnswerSheetUncheckedUpdateWithoutEvaluationsInput>
  }

  export type AnswerKeyVersionUpdateOneRequiredWithoutEvaluationsNestedInput = {
    create?: XOR<AnswerKeyVersionCreateWithoutEvaluationsInput, AnswerKeyVersionUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: AnswerKeyVersionCreateOrConnectWithoutEvaluationsInput
    upsert?: AnswerKeyVersionUpsertWithoutEvaluationsInput
    connect?: AnswerKeyVersionWhereUniqueInput
    update?: XOR<XOR<AnswerKeyVersionUpdateToOneWithWhereWithoutEvaluationsInput, AnswerKeyVersionUpdateWithoutEvaluationsInput>, AnswerKeyVersionUncheckedUpdateWithoutEvaluationsInput>
  }

  export type NormalisationVersionUpdateOneWithoutEvaluationsNestedInput = {
    create?: XOR<NormalisationVersionCreateWithoutEvaluationsInput, NormalisationVersionUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: NormalisationVersionCreateOrConnectWithoutEvaluationsInput
    upsert?: NormalisationVersionUpsertWithoutEvaluationsInput
    disconnect?: NormalisationVersionWhereInput | boolean
    delete?: NormalisationVersionWhereInput | boolean
    connect?: NormalisationVersionWhereUniqueInput
    update?: XOR<XOR<NormalisationVersionUpdateToOneWithWhereWithoutEvaluationsInput, NormalisationVersionUpdateWithoutEvaluationsInput>, NormalisationVersionUncheckedUpdateWithoutEvaluationsInput>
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

  export type NestedEnumUploadSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UploadSessionStatus | EnumUploadSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUploadSessionStatusFilter<$PrismaModel> | $Enums.UploadSessionStatus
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

  export type NestedEnumUploadSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UploadSessionStatus | EnumUploadSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UploadSessionStatus[] | ListEnumUploadSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUploadSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.UploadSessionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUploadSessionStatusFilter<$PrismaModel>
    _max?: NestedEnumUploadSessionStatusFilter<$PrismaModel>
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

  export type NestedEnumSheetIngestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetIngestStatus | EnumSheetIngestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetIngestStatusFilter<$PrismaModel> | $Enums.SheetIngestStatus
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

  export type NestedEnumSheetIngestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetIngestStatus | EnumSheetIngestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetIngestStatus[] | ListEnumSheetIngestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetIngestStatusWithAggregatesFilter<$PrismaModel> | $Enums.SheetIngestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSheetIngestStatusFilter<$PrismaModel>
    _max?: NestedEnumSheetIngestStatusFilter<$PrismaModel>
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

  export type NestedEnumReviewDispositionFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewDisposition | EnumReviewDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewDispositionFilter<$PrismaModel> | $Enums.ReviewDisposition
  }

  export type NestedEnumReviewDispositionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewDisposition | EnumReviewDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewDisposition[] | ListEnumReviewDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewDispositionWithAggregatesFilter<$PrismaModel> | $Enums.ReviewDisposition
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReviewDispositionFilter<$PrismaModel>
    _max?: NestedEnumReviewDispositionFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumAttendanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | EnumAttendanceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttendanceStatusFilter<$PrismaModel> | $Enums.AttendanceStatus
  }

  export type NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | EnumAttendanceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AttendanceStatus[] | ListEnumAttendanceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttendanceStatusFilter<$PrismaModel>
    _max?: NestedEnumAttendanceStatusFilter<$PrismaModel>
  }

  export type NestedEnumAnswerKeyStageFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerKeyStage | EnumAnswerKeyStageFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerKeyStageFilter<$PrismaModel> | $Enums.AnswerKeyStage
  }

  export type NestedEnumAnswerKeyStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerKeyStage | EnumAnswerKeyStageFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerKeyStage[] | ListEnumAnswerKeyStageFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerKeyStageWithAggregatesFilter<$PrismaModel> | $Enums.AnswerKeyStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAnswerKeyStageFilter<$PrismaModel>
    _max?: NestedEnumAnswerKeyStageFilter<$PrismaModel>
  }

  export type NestedEnumObjectionResolutionFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectionResolution | EnumObjectionResolutionFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectionResolutionFilter<$PrismaModel> | $Enums.ObjectionResolution
  }

  export type NestedEnumObjectionResolutionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectionResolution | EnumObjectionResolutionFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectionResolution[] | ListEnumObjectionResolutionFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectionResolutionWithAggregatesFilter<$PrismaModel> | $Enums.ObjectionResolution
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObjectionResolutionFilter<$PrismaModel>
    _max?: NestedEnumObjectionResolutionFilter<$PrismaModel>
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

  export type SheetEvaluationCreateWithoutSheetInput = {
    id?: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
    answerKeyVersion: AnswerKeyVersionCreateNestedOneWithoutEvaluationsInput
    normalisationVersion?: NormalisationVersionCreateNestedOneWithoutEvaluationsInput
  }

  export type SheetEvaluationUncheckedCreateWithoutSheetInput = {
    id?: string
    answerKeyVersionId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationCreateOrConnectWithoutSheetInput = {
    where: SheetEvaluationWhereUniqueInput
    create: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput>
  }

  export type SheetEvaluationCreateManySheetInputEnvelope = {
    data: SheetEvaluationCreateManySheetInput | SheetEvaluationCreateManySheetInput[]
    skipDuplicates?: boolean
  }

  export type ManualReviewTaskCreateWithoutSheetInput = {
    id?: string
    reason: string
    assignedTo?: string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: $Enums.ReviewDisposition
    resolvedAt?: Date | string | null
  }

  export type ManualReviewTaskUncheckedCreateWithoutSheetInput = {
    id?: string
    reason: string
    assignedTo?: string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: $Enums.ReviewDisposition
    resolvedAt?: Date | string | null
  }

  export type ManualReviewTaskCreateOrConnectWithoutSheetInput = {
    where: ManualReviewTaskWhereUniqueInput
    create: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
  }

  export type SheetEvaluationUpsertWithWhereUniqueWithoutSheetInput = {
    where: SheetEvaluationWhereUniqueInput
    update: XOR<SheetEvaluationUpdateWithoutSheetInput, SheetEvaluationUncheckedUpdateWithoutSheetInput>
    create: XOR<SheetEvaluationCreateWithoutSheetInput, SheetEvaluationUncheckedCreateWithoutSheetInput>
  }

  export type SheetEvaluationUpdateWithWhereUniqueWithoutSheetInput = {
    where: SheetEvaluationWhereUniqueInput
    data: XOR<SheetEvaluationUpdateWithoutSheetInput, SheetEvaluationUncheckedUpdateWithoutSheetInput>
  }

  export type SheetEvaluationUpdateManyWithWhereWithoutSheetInput = {
    where: SheetEvaluationScalarWhereInput
    data: XOR<SheetEvaluationUpdateManyMutationInput, SheetEvaluationUncheckedUpdateManyWithoutSheetInput>
  }

  export type SheetEvaluationScalarWhereInput = {
    AND?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
    OR?: SheetEvaluationScalarWhereInput[]
    NOT?: SheetEvaluationScalarWhereInput | SheetEvaluationScalarWhereInput[]
    id?: UuidFilter<"SheetEvaluation"> | string
    sheetId?: UuidFilter<"SheetEvaluation"> | string
    answerKeyVersionId?: UuidFilter<"SheetEvaluation"> | string
    normalisationVersionId?: UuidNullableFilter<"SheetEvaluation"> | string | null
    rawScore?: DecimalFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string
    normalisedScore?: DecimalNullableFilter<"SheetEvaluation"> | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFilter<"SheetEvaluation"> | number
    wrongCount?: IntFilter<"SheetEvaluation"> | number
    blankCount?: IntFilter<"SheetEvaluation"> | number
    questionBreakdown?: JsonFilter<"SheetEvaluation">
    isCurrent?: BoolFilter<"SheetEvaluation"> | boolean
    createdAt?: DateTimeFilter<"SheetEvaluation"> | Date | string
  }

  export type ManualReviewTaskUpsertWithoutSheetInput = {
    update: XOR<ManualReviewTaskUpdateWithoutSheetInput, ManualReviewTaskUncheckedUpdateWithoutSheetInput>
    create: XOR<ManualReviewTaskCreateWithoutSheetInput, ManualReviewTaskUncheckedCreateWithoutSheetInput>
    where?: ManualReviewTaskWhereInput
  }

  export type ManualReviewTaskUpdateToOneWithWhereWithoutSheetInput = {
    where?: ManualReviewTaskWhereInput
    data: XOR<ManualReviewTaskUpdateWithoutSheetInput, ManualReviewTaskUncheckedUpdateWithoutSheetInput>
  }

  export type ManualReviewTaskUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ManualReviewTaskUncheckedUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    assignedTo?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedResponses?: NullableJsonNullValueInput | InputJsonValue
    disposition?: EnumReviewDispositionFieldUpdateOperationsInput | $Enums.ReviewDisposition
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AnswerSheetCreateWithoutManualReviewInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    evaluations?: SheetEvaluationCreateNestedManyWithoutSheetInput
  }

  export type AnswerSheetUncheckedCreateWithoutManualReviewInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    evaluations?: SheetEvaluationUncheckedCreateNestedManyWithoutSheetInput
  }

  export type AnswerSheetCreateOrConnectWithoutManualReviewInput = {
    where: AnswerSheetWhereUniqueInput
    create: XOR<AnswerSheetCreateWithoutManualReviewInput, AnswerSheetUncheckedCreateWithoutManualReviewInput>
  }

  export type AnswerSheetUpsertWithoutManualReviewInput = {
    update: XOR<AnswerSheetUpdateWithoutManualReviewInput, AnswerSheetUncheckedUpdateWithoutManualReviewInput>
    create: XOR<AnswerSheetCreateWithoutManualReviewInput, AnswerSheetUncheckedCreateWithoutManualReviewInput>
    where?: AnswerSheetWhereInput
  }

  export type AnswerSheetUpdateToOneWithWhereWithoutManualReviewInput = {
    where?: AnswerSheetWhereInput
    data: XOR<AnswerSheetUpdateWithoutManualReviewInput, AnswerSheetUncheckedUpdateWithoutManualReviewInput>
  }

  export type AnswerSheetUpdateWithoutManualReviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUpdateManyWithoutSheetNestedInput
  }

  export type AnswerSheetUncheckedUpdateWithoutManualReviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluations?: SheetEvaluationUncheckedUpdateManyWithoutSheetNestedInput
  }

  export type SheetEvaluationCreateWithoutAnswerKeyVersionInput = {
    id?: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
    sheet: AnswerSheetCreateNestedOneWithoutEvaluationsInput
    normalisationVersion?: NormalisationVersionCreateNestedOneWithoutEvaluationsInput
  }

  export type SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput = {
    id?: string
    sheetId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationCreateOrConnectWithoutAnswerKeyVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    create: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput>
  }

  export type SheetEvaluationCreateManyAnswerKeyVersionInputEnvelope = {
    data: SheetEvaluationCreateManyAnswerKeyVersionInput | SheetEvaluationCreateManyAnswerKeyVersionInput[]
    skipDuplicates?: boolean
  }

  export type SheetEvaluationUpsertWithWhereUniqueWithoutAnswerKeyVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    update: XOR<SheetEvaluationUpdateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedUpdateWithoutAnswerKeyVersionInput>
    create: XOR<SheetEvaluationCreateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedCreateWithoutAnswerKeyVersionInput>
  }

  export type SheetEvaluationUpdateWithWhereUniqueWithoutAnswerKeyVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    data: XOR<SheetEvaluationUpdateWithoutAnswerKeyVersionInput, SheetEvaluationUncheckedUpdateWithoutAnswerKeyVersionInput>
  }

  export type SheetEvaluationUpdateManyWithWhereWithoutAnswerKeyVersionInput = {
    where: SheetEvaluationScalarWhereInput
    data: XOR<SheetEvaluationUpdateManyMutationInput, SheetEvaluationUncheckedUpdateManyWithoutAnswerKeyVersionInput>
  }

  export type SheetEvaluationCreateWithoutNormalisationVersionInput = {
    id?: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
    sheet: AnswerSheetCreateNestedOneWithoutEvaluationsInput
    answerKeyVersion: AnswerKeyVersionCreateNestedOneWithoutEvaluationsInput
  }

  export type SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput = {
    id?: string
    sheetId: string
    answerKeyVersionId: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationCreateOrConnectWithoutNormalisationVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    create: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput>
  }

  export type SheetEvaluationCreateManyNormalisationVersionInputEnvelope = {
    data: SheetEvaluationCreateManyNormalisationVersionInput | SheetEvaluationCreateManyNormalisationVersionInput[]
    skipDuplicates?: boolean
  }

  export type SheetEvaluationUpsertWithWhereUniqueWithoutNormalisationVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    update: XOR<SheetEvaluationUpdateWithoutNormalisationVersionInput, SheetEvaluationUncheckedUpdateWithoutNormalisationVersionInput>
    create: XOR<SheetEvaluationCreateWithoutNormalisationVersionInput, SheetEvaluationUncheckedCreateWithoutNormalisationVersionInput>
  }

  export type SheetEvaluationUpdateWithWhereUniqueWithoutNormalisationVersionInput = {
    where: SheetEvaluationWhereUniqueInput
    data: XOR<SheetEvaluationUpdateWithoutNormalisationVersionInput, SheetEvaluationUncheckedUpdateWithoutNormalisationVersionInput>
  }

  export type SheetEvaluationUpdateManyWithWhereWithoutNormalisationVersionInput = {
    where: SheetEvaluationScalarWhereInput
    data: XOR<SheetEvaluationUpdateManyMutationInput, SheetEvaluationUncheckedUpdateManyWithoutNormalisationVersionInput>
  }

  export type AnswerSheetCreateWithoutEvaluationsInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    manualReview?: ManualReviewTaskCreateNestedOneWithoutSheetInput
  }

  export type AnswerSheetUncheckedCreateWithoutEvaluationsInput = {
    id?: string
    applicantId: string
    shiftId: number
    barcode: string
    objectKey: string
    imageSha256: string
    ingestStatus?: $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: string | null
    operatorId?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    manualReview?: ManualReviewTaskUncheckedCreateNestedOneWithoutSheetInput
  }

  export type AnswerSheetCreateOrConnectWithoutEvaluationsInput = {
    where: AnswerSheetWhereUniqueInput
    create: XOR<AnswerSheetCreateWithoutEvaluationsInput, AnswerSheetUncheckedCreateWithoutEvaluationsInput>
  }

  export type AnswerKeyVersionCreateWithoutEvaluationsInput = {
    id?: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonNullValueInput | InputJsonValue
    publishedAt?: Date | string
  }

  export type AnswerKeyVersionUncheckedCreateWithoutEvaluationsInput = {
    id?: string
    shiftId: number
    versionNo: number
    stage: $Enums.AnswerKeyStage
    keyItems: JsonNullValueInput | InputJsonValue
    publishedAt?: Date | string
  }

  export type AnswerKeyVersionCreateOrConnectWithoutEvaluationsInput = {
    where: AnswerKeyVersionWhereUniqueInput
    create: XOR<AnswerKeyVersionCreateWithoutEvaluationsInput, AnswerKeyVersionUncheckedCreateWithoutEvaluationsInput>
  }

  export type NormalisationVersionCreateWithoutEvaluationsInput = {
    id?: string
    examCycle: string
    versionNo: number
    shiftStats: JsonNullValueInput | InputJsonValue
    overallMean: Decimal | DecimalJsLike | number | string
    overallSd: Decimal | DecimalJsLike | number | string
    isFinal?: boolean
    createdAt?: Date | string
  }

  export type NormalisationVersionUncheckedCreateWithoutEvaluationsInput = {
    id?: string
    examCycle: string
    versionNo: number
    shiftStats: JsonNullValueInput | InputJsonValue
    overallMean: Decimal | DecimalJsLike | number | string
    overallSd: Decimal | DecimalJsLike | number | string
    isFinal?: boolean
    createdAt?: Date | string
  }

  export type NormalisationVersionCreateOrConnectWithoutEvaluationsInput = {
    where: NormalisationVersionWhereUniqueInput
    create: XOR<NormalisationVersionCreateWithoutEvaluationsInput, NormalisationVersionUncheckedCreateWithoutEvaluationsInput>
  }

  export type AnswerSheetUpsertWithoutEvaluationsInput = {
    update: XOR<AnswerSheetUpdateWithoutEvaluationsInput, AnswerSheetUncheckedUpdateWithoutEvaluationsInput>
    create: XOR<AnswerSheetCreateWithoutEvaluationsInput, AnswerSheetUncheckedCreateWithoutEvaluationsInput>
    where?: AnswerSheetWhereInput
  }

  export type AnswerSheetUpdateToOneWithWhereWithoutEvaluationsInput = {
    where?: AnswerSheetWhereInput
    data: XOR<AnswerSheetUpdateWithoutEvaluationsInput, AnswerSheetUncheckedUpdateWithoutEvaluationsInput>
  }

  export type AnswerSheetUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    manualReview?: ManualReviewTaskUpdateOneWithoutSheetNestedInput
  }

  export type AnswerSheetUncheckedUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    barcode?: StringFieldUpdateOperationsInput | string
    objectKey?: StringFieldUpdateOperationsInput | string
    imageSha256?: StringFieldUpdateOperationsInput | string
    ingestStatus?: EnumSheetIngestStatusFieldUpdateOperationsInput | $Enums.SheetIngestStatus
    parsedResponses?: NullableJsonNullValueInput | InputJsonValue
    dispositionReason?: NullableStringFieldUpdateOperationsInput | string | null
    operatorId?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    manualReview?: ManualReviewTaskUncheckedUpdateOneWithoutSheetNestedInput
  }

  export type AnswerKeyVersionUpsertWithoutEvaluationsInput = {
    update: XOR<AnswerKeyVersionUpdateWithoutEvaluationsInput, AnswerKeyVersionUncheckedUpdateWithoutEvaluationsInput>
    create: XOR<AnswerKeyVersionCreateWithoutEvaluationsInput, AnswerKeyVersionUncheckedCreateWithoutEvaluationsInput>
    where?: AnswerKeyVersionWhereInput
  }

  export type AnswerKeyVersionUpdateToOneWithWhereWithoutEvaluationsInput = {
    where?: AnswerKeyVersionWhereInput
    data: XOR<AnswerKeyVersionUpdateWithoutEvaluationsInput, AnswerKeyVersionUncheckedUpdateWithoutEvaluationsInput>
  }

  export type AnswerKeyVersionUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerKeyVersionUncheckedUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    shiftId?: IntFieldUpdateOperationsInput | number
    versionNo?: IntFieldUpdateOperationsInput | number
    stage?: EnumAnswerKeyStageFieldUpdateOperationsInput | $Enums.AnswerKeyStage
    keyItems?: JsonNullValueInput | InputJsonValue
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NormalisationVersionUpsertWithoutEvaluationsInput = {
    update: XOR<NormalisationVersionUpdateWithoutEvaluationsInput, NormalisationVersionUncheckedUpdateWithoutEvaluationsInput>
    create: XOR<NormalisationVersionCreateWithoutEvaluationsInput, NormalisationVersionUncheckedCreateWithoutEvaluationsInput>
    where?: NormalisationVersionWhereInput
  }

  export type NormalisationVersionUpdateToOneWithWhereWithoutEvaluationsInput = {
    where?: NormalisationVersionWhereInput
    data: XOR<NormalisationVersionUpdateWithoutEvaluationsInput, NormalisationVersionUncheckedUpdateWithoutEvaluationsInput>
  }

  export type NormalisationVersionUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NormalisationVersionUncheckedUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    examCycle?: StringFieldUpdateOperationsInput | string
    versionNo?: IntFieldUpdateOperationsInput | number
    shiftStats?: JsonNullValueInput | InputJsonValue
    overallMean?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    overallSd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isFinal?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationCreateManySheetInput = {
    id?: string
    answerKeyVersionId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answerKeyVersion?: AnswerKeyVersionUpdateOneRequiredWithoutEvaluationsNestedInput
    normalisationVersion?: NormalisationVersionUpdateOneWithoutEvaluationsNestedInput
  }

  export type SheetEvaluationUncheckedUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationCreateManyAnswerKeyVersionInput = {
    id?: string
    sheetId: string
    normalisationVersionId?: string | null
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationUpdateWithoutAnswerKeyVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheet?: AnswerSheetUpdateOneRequiredWithoutEvaluationsNestedInput
    normalisationVersion?: NormalisationVersionUpdateOneWithoutEvaluationsNestedInput
  }

  export type SheetEvaluationUncheckedUpdateWithoutAnswerKeyVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutAnswerKeyVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    normalisationVersionId?: NullableStringFieldUpdateOperationsInput | string | null
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationCreateManyNormalisationVersionInput = {
    id?: string
    sheetId: string
    answerKeyVersionId: string
    rawScore: Decimal | DecimalJsLike | number | string
    normalisedScore?: Decimal | DecimalJsLike | number | string | null
    correctCount: number
    wrongCount: number
    blankCount: number
    questionBreakdown: JsonNullValueInput | InputJsonValue
    isCurrent?: boolean
    createdAt?: Date | string
  }

  export type SheetEvaluationUpdateWithoutNormalisationVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheet?: AnswerSheetUpdateOneRequiredWithoutEvaluationsNestedInput
    answerKeyVersion?: AnswerKeyVersionUpdateOneRequiredWithoutEvaluationsNestedInput
  }

  export type SheetEvaluationUncheckedUpdateWithoutNormalisationVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetEvaluationUncheckedUpdateManyWithoutNormalisationVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    answerKeyVersionId?: StringFieldUpdateOperationsInput | string
    rawScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    normalisedScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    correctCount?: IntFieldUpdateOperationsInput | number
    wrongCount?: IntFieldUpdateOperationsInput | number
    blankCount?: IntFieldUpdateOperationsInput | number
    questionBreakdown?: JsonNullValueInput | InputJsonValue
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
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