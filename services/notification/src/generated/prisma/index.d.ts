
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
 * Model CandidateContact
 * 
 */
export type CandidateContact = $Result.DefaultSelection<Prisma.$CandidateContactPayload>
/**
 * Model NotificationIntent
 * 
 */
export type NotificationIntent = $Result.DefaultSelection<Prisma.$NotificationIntentPayload>
/**
 * Model ChannelDispatch
 * 
 */
export type ChannelDispatch = $Result.DefaultSelection<Prisma.$ChannelDispatchPayload>
/**
 * Model DepartmentEndpoint
 * 
 */
export type DepartmentEndpoint = $Result.DefaultSelection<Prisma.$DepartmentEndpointPayload>
/**
 * Model DepartmentDelivery
 * 
 */
export type DepartmentDelivery = $Result.DefaultSelection<Prisma.$DepartmentDeliveryPayload>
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
  export const NotificationIntentStatus: {
  PENDING: 'PENDING',
  DELIVERED_AT_LEAST_ONCE: 'DELIVERED_AT_LEAST_ONCE',
  EXHAUSTED: 'EXHAUSTED'
};

export type NotificationIntentStatus = (typeof NotificationIntentStatus)[keyof typeof NotificationIntentStatus]


export const NotificationChannel: {
  SMS: 'SMS',
  WHATSAPP: 'WHATSAPP'
};

export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel]


export const DispatchStatus: {
  QUEUED: 'QUEUED',
  DISPATCHING: 'DISPATCHING',
  ACCEPTED_BY_PROVIDER: 'ACCEPTED_BY_PROVIDER',
  DELIVERED: 'DELIVERED',
  UNCERTAIN: 'UNCERTAIN',
  FAILED: 'FAILED'
};

export type DispatchStatus = (typeof DispatchStatus)[keyof typeof DispatchStatus]


export const DeptDeliveryStatus: {
  PENDING: 'PENDING',
  DELIVERED: 'DELIVERED',
  RETRYING: 'RETRYING',
  DLQ: 'DLQ'
};

export type DeptDeliveryStatus = (typeof DeptDeliveryStatus)[keyof typeof DeptDeliveryStatus]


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

export type NotificationIntentStatus = $Enums.NotificationIntentStatus

export const NotificationIntentStatus: typeof $Enums.NotificationIntentStatus

export type NotificationChannel = $Enums.NotificationChannel

export const NotificationChannel: typeof $Enums.NotificationChannel

export type DispatchStatus = $Enums.DispatchStatus

export const DispatchStatus: typeof $Enums.DispatchStatus

export type DeptDeliveryStatus = $Enums.DeptDeliveryStatus

export const DeptDeliveryStatus: typeof $Enums.DeptDeliveryStatus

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
 * // Fetch zero or more CandidateContacts
 * const candidateContacts = await prisma.candidateContact.findMany()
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
   * // Fetch zero or more CandidateContacts
   * const candidateContacts = await prisma.candidateContact.findMany()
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
   * `prisma.candidateContact`: Exposes CRUD operations for the **CandidateContact** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CandidateContacts
    * const candidateContacts = await prisma.candidateContact.findMany()
    * ```
    */
  get candidateContact(): Prisma.CandidateContactDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notificationIntent`: Exposes CRUD operations for the **NotificationIntent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NotificationIntents
    * const notificationIntents = await prisma.notificationIntent.findMany()
    * ```
    */
  get notificationIntent(): Prisma.NotificationIntentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.channelDispatch`: Exposes CRUD operations for the **ChannelDispatch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChannelDispatches
    * const channelDispatches = await prisma.channelDispatch.findMany()
    * ```
    */
  get channelDispatch(): Prisma.ChannelDispatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.departmentEndpoint`: Exposes CRUD operations for the **DepartmentEndpoint** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepartmentEndpoints
    * const departmentEndpoints = await prisma.departmentEndpoint.findMany()
    * ```
    */
  get departmentEndpoint(): Prisma.DepartmentEndpointDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.departmentDelivery`: Exposes CRUD operations for the **DepartmentDelivery** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepartmentDeliveries
    * const departmentDeliveries = await prisma.departmentDelivery.findMany()
    * ```
    */
  get departmentDelivery(): Prisma.DepartmentDeliveryDelegate<ExtArgs, ClientOptions>;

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
    CandidateContact: 'CandidateContact',
    NotificationIntent: 'NotificationIntent',
    ChannelDispatch: 'ChannelDispatch',
    DepartmentEndpoint: 'DepartmentEndpoint',
    DepartmentDelivery: 'DepartmentDelivery',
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
      modelProps: "candidateContact" | "notificationIntent" | "channelDispatch" | "departmentEndpoint" | "departmentDelivery" | "outboxEvent" | "processedEvent" | "jobDispatch"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      CandidateContact: {
        payload: Prisma.$CandidateContactPayload<ExtArgs>
        fields: Prisma.CandidateContactFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateContactFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateContactFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          findFirst: {
            args: Prisma.CandidateContactFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateContactFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          findMany: {
            args: Prisma.CandidateContactFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>[]
          }
          create: {
            args: Prisma.CandidateContactCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          createMany: {
            args: Prisma.CandidateContactCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateContactCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>[]
          }
          delete: {
            args: Prisma.CandidateContactDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          update: {
            args: Prisma.CandidateContactUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          deleteMany: {
            args: Prisma.CandidateContactDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateContactUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidateContactUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>[]
          }
          upsert: {
            args: Prisma.CandidateContactUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateContactPayload>
          }
          aggregate: {
            args: Prisma.CandidateContactAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidateContact>
          }
          groupBy: {
            args: Prisma.CandidateContactGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateContactGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateContactCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateContactCountAggregateOutputType> | number
          }
        }
      }
      NotificationIntent: {
        payload: Prisma.$NotificationIntentPayload<ExtArgs>
        fields: Prisma.NotificationIntentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotificationIntentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotificationIntentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          findFirst: {
            args: Prisma.NotificationIntentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotificationIntentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          findMany: {
            args: Prisma.NotificationIntentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>[]
          }
          create: {
            args: Prisma.NotificationIntentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          createMany: {
            args: Prisma.NotificationIntentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotificationIntentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>[]
          }
          delete: {
            args: Prisma.NotificationIntentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          update: {
            args: Prisma.NotificationIntentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          deleteMany: {
            args: Prisma.NotificationIntentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotificationIntentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NotificationIntentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>[]
          }
          upsert: {
            args: Prisma.NotificationIntentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationIntentPayload>
          }
          aggregate: {
            args: Prisma.NotificationIntentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotificationIntent>
          }
          groupBy: {
            args: Prisma.NotificationIntentGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationIntentGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotificationIntentCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationIntentCountAggregateOutputType> | number
          }
        }
      }
      ChannelDispatch: {
        payload: Prisma.$ChannelDispatchPayload<ExtArgs>
        fields: Prisma.ChannelDispatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChannelDispatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChannelDispatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          findFirst: {
            args: Prisma.ChannelDispatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChannelDispatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          findMany: {
            args: Prisma.ChannelDispatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>[]
          }
          create: {
            args: Prisma.ChannelDispatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          createMany: {
            args: Prisma.ChannelDispatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChannelDispatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>[]
          }
          delete: {
            args: Prisma.ChannelDispatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          update: {
            args: Prisma.ChannelDispatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          deleteMany: {
            args: Prisma.ChannelDispatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChannelDispatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChannelDispatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>[]
          }
          upsert: {
            args: Prisma.ChannelDispatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChannelDispatchPayload>
          }
          aggregate: {
            args: Prisma.ChannelDispatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChannelDispatch>
          }
          groupBy: {
            args: Prisma.ChannelDispatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChannelDispatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChannelDispatchCountArgs<ExtArgs>
            result: $Utils.Optional<ChannelDispatchCountAggregateOutputType> | number
          }
        }
      }
      DepartmentEndpoint: {
        payload: Prisma.$DepartmentEndpointPayload<ExtArgs>
        fields: Prisma.DepartmentEndpointFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartmentEndpointFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartmentEndpointFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          findFirst: {
            args: Prisma.DepartmentEndpointFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartmentEndpointFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          findMany: {
            args: Prisma.DepartmentEndpointFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>[]
          }
          create: {
            args: Prisma.DepartmentEndpointCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          createMany: {
            args: Prisma.DepartmentEndpointCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartmentEndpointCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>[]
          }
          delete: {
            args: Prisma.DepartmentEndpointDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          update: {
            args: Prisma.DepartmentEndpointUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          deleteMany: {
            args: Prisma.DepartmentEndpointDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartmentEndpointUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartmentEndpointUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>[]
          }
          upsert: {
            args: Prisma.DepartmentEndpointUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentEndpointPayload>
          }
          aggregate: {
            args: Prisma.DepartmentEndpointAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartmentEndpoint>
          }
          groupBy: {
            args: Prisma.DepartmentEndpointGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartmentEndpointGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartmentEndpointCountArgs<ExtArgs>
            result: $Utils.Optional<DepartmentEndpointCountAggregateOutputType> | number
          }
        }
      }
      DepartmentDelivery: {
        payload: Prisma.$DepartmentDeliveryPayload<ExtArgs>
        fields: Prisma.DepartmentDeliveryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartmentDeliveryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartmentDeliveryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          findFirst: {
            args: Prisma.DepartmentDeliveryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartmentDeliveryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          findMany: {
            args: Prisma.DepartmentDeliveryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>[]
          }
          create: {
            args: Prisma.DepartmentDeliveryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          createMany: {
            args: Prisma.DepartmentDeliveryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartmentDeliveryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>[]
          }
          delete: {
            args: Prisma.DepartmentDeliveryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          update: {
            args: Prisma.DepartmentDeliveryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          deleteMany: {
            args: Prisma.DepartmentDeliveryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartmentDeliveryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartmentDeliveryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>[]
          }
          upsert: {
            args: Prisma.DepartmentDeliveryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentDeliveryPayload>
          }
          aggregate: {
            args: Prisma.DepartmentDeliveryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartmentDelivery>
          }
          groupBy: {
            args: Prisma.DepartmentDeliveryGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartmentDeliveryGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartmentDeliveryCountArgs<ExtArgs>
            result: $Utils.Optional<DepartmentDeliveryCountAggregateOutputType> | number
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
    candidateContact?: CandidateContactOmit
    notificationIntent?: NotificationIntentOmit
    channelDispatch?: ChannelDispatchOmit
    departmentEndpoint?: DepartmentEndpointOmit
    departmentDelivery?: DepartmentDeliveryOmit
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
   * Count Type NotificationIntentCountOutputType
   */

  export type NotificationIntentCountOutputType = {
    dispatches: number
  }

  export type NotificationIntentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dispatches?: boolean | NotificationIntentCountOutputTypeCountDispatchesArgs
  }

  // Custom InputTypes
  /**
   * NotificationIntentCountOutputType without action
   */
  export type NotificationIntentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntentCountOutputType
     */
    select?: NotificationIntentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NotificationIntentCountOutputType without action
   */
  export type NotificationIntentCountOutputTypeCountDispatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChannelDispatchWhereInput
  }


  /**
   * Models
   */

  /**
   * Model CandidateContact
   */

  export type AggregateCandidateContact = {
    _count: CandidateContactCountAggregateOutputType | null
    _min: CandidateContactMinAggregateOutputType | null
    _max: CandidateContactMaxAggregateOutputType | null
  }

  export type CandidateContactMinAggregateOutputType = {
    applicantId: string | null
    phone: string | null
    whatsappOptIn: boolean | null
    updatedAt: Date | null
  }

  export type CandidateContactMaxAggregateOutputType = {
    applicantId: string | null
    phone: string | null
    whatsappOptIn: boolean | null
    updatedAt: Date | null
  }

  export type CandidateContactCountAggregateOutputType = {
    applicantId: number
    phone: number
    whatsappOptIn: number
    updatedAt: number
    _all: number
  }


  export type CandidateContactMinAggregateInputType = {
    applicantId?: true
    phone?: true
    whatsappOptIn?: true
    updatedAt?: true
  }

  export type CandidateContactMaxAggregateInputType = {
    applicantId?: true
    phone?: true
    whatsappOptIn?: true
    updatedAt?: true
  }

  export type CandidateContactCountAggregateInputType = {
    applicantId?: true
    phone?: true
    whatsappOptIn?: true
    updatedAt?: true
    _all?: true
  }

  export type CandidateContactAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateContact to aggregate.
     */
    where?: CandidateContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateContacts to fetch.
     */
    orderBy?: CandidateContactOrderByWithRelationInput | CandidateContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CandidateContacts
    **/
    _count?: true | CandidateContactCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateContactMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateContactMaxAggregateInputType
  }

  export type GetCandidateContactAggregateType<T extends CandidateContactAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidateContact]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidateContact[P]>
      : GetScalarType<T[P], AggregateCandidateContact[P]>
  }




  export type CandidateContactGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateContactWhereInput
    orderBy?: CandidateContactOrderByWithAggregationInput | CandidateContactOrderByWithAggregationInput[]
    by: CandidateContactScalarFieldEnum[] | CandidateContactScalarFieldEnum
    having?: CandidateContactScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateContactCountAggregateInputType | true
    _min?: CandidateContactMinAggregateInputType
    _max?: CandidateContactMaxAggregateInputType
  }

  export type CandidateContactGroupByOutputType = {
    applicantId: string
    phone: string
    whatsappOptIn: boolean
    updatedAt: Date
    _count: CandidateContactCountAggregateOutputType | null
    _min: CandidateContactMinAggregateOutputType | null
    _max: CandidateContactMaxAggregateOutputType | null
  }

  type GetCandidateContactGroupByPayload<T extends CandidateContactGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateContactGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateContactGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateContactGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateContactGroupByOutputType[P]>
        }
      >
    >


  export type CandidateContactSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    phone?: boolean
    whatsappOptIn?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateContact"]>

  export type CandidateContactSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    phone?: boolean
    whatsappOptIn?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateContact"]>

  export type CandidateContactSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    applicantId?: boolean
    phone?: boolean
    whatsappOptIn?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidateContact"]>

  export type CandidateContactSelectScalar = {
    applicantId?: boolean
    phone?: boolean
    whatsappOptIn?: boolean
    updatedAt?: boolean
  }

  export type CandidateContactOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"applicantId" | "phone" | "whatsappOptIn" | "updatedAt", ExtArgs["result"]["candidateContact"]>

  export type $CandidateContactPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CandidateContact"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      applicantId: string
      phone: string
      whatsappOptIn: boolean
      updatedAt: Date
    }, ExtArgs["result"]["candidateContact"]>
    composites: {}
  }

  type CandidateContactGetPayload<S extends boolean | null | undefined | CandidateContactDefaultArgs> = $Result.GetResult<Prisma.$CandidateContactPayload, S>

  type CandidateContactCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidateContactFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidateContactCountAggregateInputType | true
    }

  export interface CandidateContactDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CandidateContact'], meta: { name: 'CandidateContact' } }
    /**
     * Find zero or one CandidateContact that matches the filter.
     * @param {CandidateContactFindUniqueArgs} args - Arguments to find a CandidateContact
     * @example
     * // Get one CandidateContact
     * const candidateContact = await prisma.candidateContact.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateContactFindUniqueArgs>(args: SelectSubset<T, CandidateContactFindUniqueArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CandidateContact that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidateContactFindUniqueOrThrowArgs} args - Arguments to find a CandidateContact
     * @example
     * // Get one CandidateContact
     * const candidateContact = await prisma.candidateContact.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateContactFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateContactFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateContact that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactFindFirstArgs} args - Arguments to find a CandidateContact
     * @example
     * // Get one CandidateContact
     * const candidateContact = await prisma.candidateContact.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateContactFindFirstArgs>(args?: SelectSubset<T, CandidateContactFindFirstArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateContact that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactFindFirstOrThrowArgs} args - Arguments to find a CandidateContact
     * @example
     * // Get one CandidateContact
     * const candidateContact = await prisma.candidateContact.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateContactFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateContactFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CandidateContacts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CandidateContacts
     * const candidateContacts = await prisma.candidateContact.findMany()
     * 
     * // Get first 10 CandidateContacts
     * const candidateContacts = await prisma.candidateContact.findMany({ take: 10 })
     * 
     * // Only select the `applicantId`
     * const candidateContactWithApplicantIdOnly = await prisma.candidateContact.findMany({ select: { applicantId: true } })
     * 
     */
    findMany<T extends CandidateContactFindManyArgs>(args?: SelectSubset<T, CandidateContactFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CandidateContact.
     * @param {CandidateContactCreateArgs} args - Arguments to create a CandidateContact.
     * @example
     * // Create one CandidateContact
     * const CandidateContact = await prisma.candidateContact.create({
     *   data: {
     *     // ... data to create a CandidateContact
     *   }
     * })
     * 
     */
    create<T extends CandidateContactCreateArgs>(args: SelectSubset<T, CandidateContactCreateArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CandidateContacts.
     * @param {CandidateContactCreateManyArgs} args - Arguments to create many CandidateContacts.
     * @example
     * // Create many CandidateContacts
     * const candidateContact = await prisma.candidateContact.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateContactCreateManyArgs>(args?: SelectSubset<T, CandidateContactCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CandidateContacts and returns the data saved in the database.
     * @param {CandidateContactCreateManyAndReturnArgs} args - Arguments to create many CandidateContacts.
     * @example
     * // Create many CandidateContacts
     * const candidateContact = await prisma.candidateContact.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CandidateContacts and only return the `applicantId`
     * const candidateContactWithApplicantIdOnly = await prisma.candidateContact.createManyAndReturn({
     *   select: { applicantId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateContactCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateContactCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CandidateContact.
     * @param {CandidateContactDeleteArgs} args - Arguments to delete one CandidateContact.
     * @example
     * // Delete one CandidateContact
     * const CandidateContact = await prisma.candidateContact.delete({
     *   where: {
     *     // ... filter to delete one CandidateContact
     *   }
     * })
     * 
     */
    delete<T extends CandidateContactDeleteArgs>(args: SelectSubset<T, CandidateContactDeleteArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CandidateContact.
     * @param {CandidateContactUpdateArgs} args - Arguments to update one CandidateContact.
     * @example
     * // Update one CandidateContact
     * const candidateContact = await prisma.candidateContact.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateContactUpdateArgs>(args: SelectSubset<T, CandidateContactUpdateArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CandidateContacts.
     * @param {CandidateContactDeleteManyArgs} args - Arguments to filter CandidateContacts to delete.
     * @example
     * // Delete a few CandidateContacts
     * const { count } = await prisma.candidateContact.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateContactDeleteManyArgs>(args?: SelectSubset<T, CandidateContactDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CandidateContacts
     * const candidateContact = await prisma.candidateContact.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateContactUpdateManyArgs>(args: SelectSubset<T, CandidateContactUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateContacts and returns the data updated in the database.
     * @param {CandidateContactUpdateManyAndReturnArgs} args - Arguments to update many CandidateContacts.
     * @example
     * // Update many CandidateContacts
     * const candidateContact = await prisma.candidateContact.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CandidateContacts and only return the `applicantId`
     * const candidateContactWithApplicantIdOnly = await prisma.candidateContact.updateManyAndReturn({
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
    updateManyAndReturn<T extends CandidateContactUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidateContactUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CandidateContact.
     * @param {CandidateContactUpsertArgs} args - Arguments to update or create a CandidateContact.
     * @example
     * // Update or create a CandidateContact
     * const candidateContact = await prisma.candidateContact.upsert({
     *   create: {
     *     // ... data to create a CandidateContact
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CandidateContact we want to update
     *   }
     * })
     */
    upsert<T extends CandidateContactUpsertArgs>(args: SelectSubset<T, CandidateContactUpsertArgs<ExtArgs>>): Prisma__CandidateContactClient<$Result.GetResult<Prisma.$CandidateContactPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CandidateContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactCountArgs} args - Arguments to filter CandidateContacts to count.
     * @example
     * // Count the number of CandidateContacts
     * const count = await prisma.candidateContact.count({
     *   where: {
     *     // ... the filter for the CandidateContacts we want to count
     *   }
     * })
    **/
    count<T extends CandidateContactCountArgs>(
      args?: Subset<T, CandidateContactCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateContactCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CandidateContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CandidateContactAggregateArgs>(args: Subset<T, CandidateContactAggregateArgs>): Prisma.PrismaPromise<GetCandidateContactAggregateType<T>>

    /**
     * Group by CandidateContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateContactGroupByArgs} args - Group by arguments.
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
      T extends CandidateContactGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateContactGroupByArgs['orderBy'] }
        : { orderBy?: CandidateContactGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CandidateContactGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateContactGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CandidateContact model
   */
  readonly fields: CandidateContactFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CandidateContact.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateContactClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the CandidateContact model
   */
  interface CandidateContactFieldRefs {
    readonly applicantId: FieldRef<"CandidateContact", 'String'>
    readonly phone: FieldRef<"CandidateContact", 'String'>
    readonly whatsappOptIn: FieldRef<"CandidateContact", 'Boolean'>
    readonly updatedAt: FieldRef<"CandidateContact", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CandidateContact findUnique
   */
  export type CandidateContactFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter, which CandidateContact to fetch.
     */
    where: CandidateContactWhereUniqueInput
  }

  /**
   * CandidateContact findUniqueOrThrow
   */
  export type CandidateContactFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter, which CandidateContact to fetch.
     */
    where: CandidateContactWhereUniqueInput
  }

  /**
   * CandidateContact findFirst
   */
  export type CandidateContactFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter, which CandidateContact to fetch.
     */
    where?: CandidateContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateContacts to fetch.
     */
    orderBy?: CandidateContactOrderByWithRelationInput | CandidateContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateContacts.
     */
    cursor?: CandidateContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateContacts.
     */
    distinct?: CandidateContactScalarFieldEnum | CandidateContactScalarFieldEnum[]
  }

  /**
   * CandidateContact findFirstOrThrow
   */
  export type CandidateContactFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter, which CandidateContact to fetch.
     */
    where?: CandidateContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateContacts to fetch.
     */
    orderBy?: CandidateContactOrderByWithRelationInput | CandidateContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateContacts.
     */
    cursor?: CandidateContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateContacts.
     */
    distinct?: CandidateContactScalarFieldEnum | CandidateContactScalarFieldEnum[]
  }

  /**
   * CandidateContact findMany
   */
  export type CandidateContactFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter, which CandidateContacts to fetch.
     */
    where?: CandidateContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateContacts to fetch.
     */
    orderBy?: CandidateContactOrderByWithRelationInput | CandidateContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CandidateContacts.
     */
    cursor?: CandidateContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateContacts.
     */
    skip?: number
    distinct?: CandidateContactScalarFieldEnum | CandidateContactScalarFieldEnum[]
  }

  /**
   * CandidateContact create
   */
  export type CandidateContactCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * The data needed to create a CandidateContact.
     */
    data: XOR<CandidateContactCreateInput, CandidateContactUncheckedCreateInput>
  }

  /**
   * CandidateContact createMany
   */
  export type CandidateContactCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CandidateContacts.
     */
    data: CandidateContactCreateManyInput | CandidateContactCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateContact createManyAndReturn
   */
  export type CandidateContactCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * The data used to create many CandidateContacts.
     */
    data: CandidateContactCreateManyInput | CandidateContactCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateContact update
   */
  export type CandidateContactUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * The data needed to update a CandidateContact.
     */
    data: XOR<CandidateContactUpdateInput, CandidateContactUncheckedUpdateInput>
    /**
     * Choose, which CandidateContact to update.
     */
    where: CandidateContactWhereUniqueInput
  }

  /**
   * CandidateContact updateMany
   */
  export type CandidateContactUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CandidateContacts.
     */
    data: XOR<CandidateContactUpdateManyMutationInput, CandidateContactUncheckedUpdateManyInput>
    /**
     * Filter which CandidateContacts to update
     */
    where?: CandidateContactWhereInput
    /**
     * Limit how many CandidateContacts to update.
     */
    limit?: number
  }

  /**
   * CandidateContact updateManyAndReturn
   */
  export type CandidateContactUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * The data used to update CandidateContacts.
     */
    data: XOR<CandidateContactUpdateManyMutationInput, CandidateContactUncheckedUpdateManyInput>
    /**
     * Filter which CandidateContacts to update
     */
    where?: CandidateContactWhereInput
    /**
     * Limit how many CandidateContacts to update.
     */
    limit?: number
  }

  /**
   * CandidateContact upsert
   */
  export type CandidateContactUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * The filter to search for the CandidateContact to update in case it exists.
     */
    where: CandidateContactWhereUniqueInput
    /**
     * In case the CandidateContact found by the `where` argument doesn't exist, create a new CandidateContact with this data.
     */
    create: XOR<CandidateContactCreateInput, CandidateContactUncheckedCreateInput>
    /**
     * In case the CandidateContact was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateContactUpdateInput, CandidateContactUncheckedUpdateInput>
  }

  /**
   * CandidateContact delete
   */
  export type CandidateContactDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
    /**
     * Filter which CandidateContact to delete.
     */
    where: CandidateContactWhereUniqueInput
  }

  /**
   * CandidateContact deleteMany
   */
  export type CandidateContactDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateContacts to delete
     */
    where?: CandidateContactWhereInput
    /**
     * Limit how many CandidateContacts to delete.
     */
    limit?: number
  }

  /**
   * CandidateContact without action
   */
  export type CandidateContactDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateContact
     */
    select?: CandidateContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateContact
     */
    omit?: CandidateContactOmit<ExtArgs> | null
  }


  /**
   * Model NotificationIntent
   */

  export type AggregateNotificationIntent = {
    _count: NotificationIntentCountAggregateOutputType | null
    _avg: NotificationIntentAvgAggregateOutputType | null
    _sum: NotificationIntentSumAggregateOutputType | null
    _min: NotificationIntentMinAggregateOutputType | null
    _max: NotificationIntentMaxAggregateOutputType | null
  }

  export type NotificationIntentAvgAggregateOutputType = {
    priority: number | null
  }

  export type NotificationIntentSumAggregateOutputType = {
    priority: number | null
  }

  export type NotificationIntentMinAggregateOutputType = {
    id: string | null
    applicantId: string | null
    sourceEventId: string | null
    notificationType: string | null
    priority: number | null
    status: $Enums.NotificationIntentStatus | null
    createdAt: Date | null
  }

  export type NotificationIntentMaxAggregateOutputType = {
    id: string | null
    applicantId: string | null
    sourceEventId: string | null
    notificationType: string | null
    priority: number | null
    status: $Enums.NotificationIntentStatus | null
    createdAt: Date | null
  }

  export type NotificationIntentCountAggregateOutputType = {
    id: number
    applicantId: number
    sourceEventId: number
    notificationType: number
    priority: number
    payloadJson: number
    status: number
    createdAt: number
    _all: number
  }


  export type NotificationIntentAvgAggregateInputType = {
    priority?: true
  }

  export type NotificationIntentSumAggregateInputType = {
    priority?: true
  }

  export type NotificationIntentMinAggregateInputType = {
    id?: true
    applicantId?: true
    sourceEventId?: true
    notificationType?: true
    priority?: true
    status?: true
    createdAt?: true
  }

  export type NotificationIntentMaxAggregateInputType = {
    id?: true
    applicantId?: true
    sourceEventId?: true
    notificationType?: true
    priority?: true
    status?: true
    createdAt?: true
  }

  export type NotificationIntentCountAggregateInputType = {
    id?: true
    applicantId?: true
    sourceEventId?: true
    notificationType?: true
    priority?: true
    payloadJson?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type NotificationIntentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationIntent to aggregate.
     */
    where?: NotificationIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationIntents to fetch.
     */
    orderBy?: NotificationIntentOrderByWithRelationInput | NotificationIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotificationIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NotificationIntents
    **/
    _count?: true | NotificationIntentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotificationIntentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotificationIntentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationIntentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationIntentMaxAggregateInputType
  }

  export type GetNotificationIntentAggregateType<T extends NotificationIntentAggregateArgs> = {
        [P in keyof T & keyof AggregateNotificationIntent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotificationIntent[P]>
      : GetScalarType<T[P], AggregateNotificationIntent[P]>
  }




  export type NotificationIntentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationIntentWhereInput
    orderBy?: NotificationIntentOrderByWithAggregationInput | NotificationIntentOrderByWithAggregationInput[]
    by: NotificationIntentScalarFieldEnum[] | NotificationIntentScalarFieldEnum
    having?: NotificationIntentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationIntentCountAggregateInputType | true
    _avg?: NotificationIntentAvgAggregateInputType
    _sum?: NotificationIntentSumAggregateInputType
    _min?: NotificationIntentMinAggregateInputType
    _max?: NotificationIntentMaxAggregateInputType
  }

  export type NotificationIntentGroupByOutputType = {
    id: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority: number
    payloadJson: JsonValue
    status: $Enums.NotificationIntentStatus
    createdAt: Date
    _count: NotificationIntentCountAggregateOutputType | null
    _avg: NotificationIntentAvgAggregateOutputType | null
    _sum: NotificationIntentSumAggregateOutputType | null
    _min: NotificationIntentMinAggregateOutputType | null
    _max: NotificationIntentMaxAggregateOutputType | null
  }

  type GetNotificationIntentGroupByPayload<T extends NotificationIntentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationIntentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationIntentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationIntentGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationIntentGroupByOutputType[P]>
        }
      >
    >


  export type NotificationIntentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    sourceEventId?: boolean
    notificationType?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    createdAt?: boolean
    dispatches?: boolean | NotificationIntent$dispatchesArgs<ExtArgs>
    _count?: boolean | NotificationIntentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notificationIntent"]>

  export type NotificationIntentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    sourceEventId?: boolean
    notificationType?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["notificationIntent"]>

  export type NotificationIntentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicantId?: boolean
    sourceEventId?: boolean
    notificationType?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["notificationIntent"]>

  export type NotificationIntentSelectScalar = {
    id?: boolean
    applicantId?: boolean
    sourceEventId?: boolean
    notificationType?: boolean
    priority?: boolean
    payloadJson?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type NotificationIntentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicantId" | "sourceEventId" | "notificationType" | "priority" | "payloadJson" | "status" | "createdAt", ExtArgs["result"]["notificationIntent"]>
  export type NotificationIntentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dispatches?: boolean | NotificationIntent$dispatchesArgs<ExtArgs>
    _count?: boolean | NotificationIntentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type NotificationIntentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type NotificationIntentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $NotificationIntentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NotificationIntent"
    objects: {
      dispatches: Prisma.$ChannelDispatchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicantId: string
      sourceEventId: string
      notificationType: string
      priority: number
      payloadJson: Prisma.JsonValue
      status: $Enums.NotificationIntentStatus
      createdAt: Date
    }, ExtArgs["result"]["notificationIntent"]>
    composites: {}
  }

  type NotificationIntentGetPayload<S extends boolean | null | undefined | NotificationIntentDefaultArgs> = $Result.GetResult<Prisma.$NotificationIntentPayload, S>

  type NotificationIntentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotificationIntentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationIntentCountAggregateInputType | true
    }

  export interface NotificationIntentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NotificationIntent'], meta: { name: 'NotificationIntent' } }
    /**
     * Find zero or one NotificationIntent that matches the filter.
     * @param {NotificationIntentFindUniqueArgs} args - Arguments to find a NotificationIntent
     * @example
     * // Get one NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationIntentFindUniqueArgs>(args: SelectSubset<T, NotificationIntentFindUniqueArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NotificationIntent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotificationIntentFindUniqueOrThrowArgs} args - Arguments to find a NotificationIntent
     * @example
     * // Get one NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationIntentFindUniqueOrThrowArgs>(args: SelectSubset<T, NotificationIntentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotificationIntent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentFindFirstArgs} args - Arguments to find a NotificationIntent
     * @example
     * // Get one NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationIntentFindFirstArgs>(args?: SelectSubset<T, NotificationIntentFindFirstArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotificationIntent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentFindFirstOrThrowArgs} args - Arguments to find a NotificationIntent
     * @example
     * // Get one NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationIntentFindFirstOrThrowArgs>(args?: SelectSubset<T, NotificationIntentFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NotificationIntents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NotificationIntents
     * const notificationIntents = await prisma.notificationIntent.findMany()
     * 
     * // Get first 10 NotificationIntents
     * const notificationIntents = await prisma.notificationIntent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notificationIntentWithIdOnly = await prisma.notificationIntent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NotificationIntentFindManyArgs>(args?: SelectSubset<T, NotificationIntentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NotificationIntent.
     * @param {NotificationIntentCreateArgs} args - Arguments to create a NotificationIntent.
     * @example
     * // Create one NotificationIntent
     * const NotificationIntent = await prisma.notificationIntent.create({
     *   data: {
     *     // ... data to create a NotificationIntent
     *   }
     * })
     * 
     */
    create<T extends NotificationIntentCreateArgs>(args: SelectSubset<T, NotificationIntentCreateArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NotificationIntents.
     * @param {NotificationIntentCreateManyArgs} args - Arguments to create many NotificationIntents.
     * @example
     * // Create many NotificationIntents
     * const notificationIntent = await prisma.notificationIntent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotificationIntentCreateManyArgs>(args?: SelectSubset<T, NotificationIntentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NotificationIntents and returns the data saved in the database.
     * @param {NotificationIntentCreateManyAndReturnArgs} args - Arguments to create many NotificationIntents.
     * @example
     * // Create many NotificationIntents
     * const notificationIntent = await prisma.notificationIntent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NotificationIntents and only return the `id`
     * const notificationIntentWithIdOnly = await prisma.notificationIntent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotificationIntentCreateManyAndReturnArgs>(args?: SelectSubset<T, NotificationIntentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NotificationIntent.
     * @param {NotificationIntentDeleteArgs} args - Arguments to delete one NotificationIntent.
     * @example
     * // Delete one NotificationIntent
     * const NotificationIntent = await prisma.notificationIntent.delete({
     *   where: {
     *     // ... filter to delete one NotificationIntent
     *   }
     * })
     * 
     */
    delete<T extends NotificationIntentDeleteArgs>(args: SelectSubset<T, NotificationIntentDeleteArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NotificationIntent.
     * @param {NotificationIntentUpdateArgs} args - Arguments to update one NotificationIntent.
     * @example
     * // Update one NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotificationIntentUpdateArgs>(args: SelectSubset<T, NotificationIntentUpdateArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NotificationIntents.
     * @param {NotificationIntentDeleteManyArgs} args - Arguments to filter NotificationIntents to delete.
     * @example
     * // Delete a few NotificationIntents
     * const { count } = await prisma.notificationIntent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotificationIntentDeleteManyArgs>(args?: SelectSubset<T, NotificationIntentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotificationIntents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NotificationIntents
     * const notificationIntent = await prisma.notificationIntent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotificationIntentUpdateManyArgs>(args: SelectSubset<T, NotificationIntentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotificationIntents and returns the data updated in the database.
     * @param {NotificationIntentUpdateManyAndReturnArgs} args - Arguments to update many NotificationIntents.
     * @example
     * // Update many NotificationIntents
     * const notificationIntent = await prisma.notificationIntent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NotificationIntents and only return the `id`
     * const notificationIntentWithIdOnly = await prisma.notificationIntent.updateManyAndReturn({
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
    updateManyAndReturn<T extends NotificationIntentUpdateManyAndReturnArgs>(args: SelectSubset<T, NotificationIntentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NotificationIntent.
     * @param {NotificationIntentUpsertArgs} args - Arguments to update or create a NotificationIntent.
     * @example
     * // Update or create a NotificationIntent
     * const notificationIntent = await prisma.notificationIntent.upsert({
     *   create: {
     *     // ... data to create a NotificationIntent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NotificationIntent we want to update
     *   }
     * })
     */
    upsert<T extends NotificationIntentUpsertArgs>(args: SelectSubset<T, NotificationIntentUpsertArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NotificationIntents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentCountArgs} args - Arguments to filter NotificationIntents to count.
     * @example
     * // Count the number of NotificationIntents
     * const count = await prisma.notificationIntent.count({
     *   where: {
     *     // ... the filter for the NotificationIntents we want to count
     *   }
     * })
    **/
    count<T extends NotificationIntentCountArgs>(
      args?: Subset<T, NotificationIntentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationIntentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NotificationIntent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NotificationIntentAggregateArgs>(args: Subset<T, NotificationIntentAggregateArgs>): Prisma.PrismaPromise<GetNotificationIntentAggregateType<T>>

    /**
     * Group by NotificationIntent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationIntentGroupByArgs} args - Group by arguments.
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
      T extends NotificationIntentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotificationIntentGroupByArgs['orderBy'] }
        : { orderBy?: NotificationIntentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, NotificationIntentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationIntentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NotificationIntent model
   */
  readonly fields: NotificationIntentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NotificationIntent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotificationIntentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    dispatches<T extends NotificationIntent$dispatchesArgs<ExtArgs> = {}>(args?: Subset<T, NotificationIntent$dispatchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the NotificationIntent model
   */
  interface NotificationIntentFieldRefs {
    readonly id: FieldRef<"NotificationIntent", 'String'>
    readonly applicantId: FieldRef<"NotificationIntent", 'String'>
    readonly sourceEventId: FieldRef<"NotificationIntent", 'String'>
    readonly notificationType: FieldRef<"NotificationIntent", 'String'>
    readonly priority: FieldRef<"NotificationIntent", 'Int'>
    readonly payloadJson: FieldRef<"NotificationIntent", 'Json'>
    readonly status: FieldRef<"NotificationIntent", 'NotificationIntentStatus'>
    readonly createdAt: FieldRef<"NotificationIntent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NotificationIntent findUnique
   */
  export type NotificationIntentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter, which NotificationIntent to fetch.
     */
    where: NotificationIntentWhereUniqueInput
  }

  /**
   * NotificationIntent findUniqueOrThrow
   */
  export type NotificationIntentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter, which NotificationIntent to fetch.
     */
    where: NotificationIntentWhereUniqueInput
  }

  /**
   * NotificationIntent findFirst
   */
  export type NotificationIntentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter, which NotificationIntent to fetch.
     */
    where?: NotificationIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationIntents to fetch.
     */
    orderBy?: NotificationIntentOrderByWithRelationInput | NotificationIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotificationIntents.
     */
    cursor?: NotificationIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotificationIntents.
     */
    distinct?: NotificationIntentScalarFieldEnum | NotificationIntentScalarFieldEnum[]
  }

  /**
   * NotificationIntent findFirstOrThrow
   */
  export type NotificationIntentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter, which NotificationIntent to fetch.
     */
    where?: NotificationIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationIntents to fetch.
     */
    orderBy?: NotificationIntentOrderByWithRelationInput | NotificationIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotificationIntents.
     */
    cursor?: NotificationIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationIntents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotificationIntents.
     */
    distinct?: NotificationIntentScalarFieldEnum | NotificationIntentScalarFieldEnum[]
  }

  /**
   * NotificationIntent findMany
   */
  export type NotificationIntentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter, which NotificationIntents to fetch.
     */
    where?: NotificationIntentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationIntents to fetch.
     */
    orderBy?: NotificationIntentOrderByWithRelationInput | NotificationIntentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NotificationIntents.
     */
    cursor?: NotificationIntentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationIntents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationIntents.
     */
    skip?: number
    distinct?: NotificationIntentScalarFieldEnum | NotificationIntentScalarFieldEnum[]
  }

  /**
   * NotificationIntent create
   */
  export type NotificationIntentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * The data needed to create a NotificationIntent.
     */
    data: XOR<NotificationIntentCreateInput, NotificationIntentUncheckedCreateInput>
  }

  /**
   * NotificationIntent createMany
   */
  export type NotificationIntentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NotificationIntents.
     */
    data: NotificationIntentCreateManyInput | NotificationIntentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NotificationIntent createManyAndReturn
   */
  export type NotificationIntentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * The data used to create many NotificationIntents.
     */
    data: NotificationIntentCreateManyInput | NotificationIntentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NotificationIntent update
   */
  export type NotificationIntentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * The data needed to update a NotificationIntent.
     */
    data: XOR<NotificationIntentUpdateInput, NotificationIntentUncheckedUpdateInput>
    /**
     * Choose, which NotificationIntent to update.
     */
    where: NotificationIntentWhereUniqueInput
  }

  /**
   * NotificationIntent updateMany
   */
  export type NotificationIntentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NotificationIntents.
     */
    data: XOR<NotificationIntentUpdateManyMutationInput, NotificationIntentUncheckedUpdateManyInput>
    /**
     * Filter which NotificationIntents to update
     */
    where?: NotificationIntentWhereInput
    /**
     * Limit how many NotificationIntents to update.
     */
    limit?: number
  }

  /**
   * NotificationIntent updateManyAndReturn
   */
  export type NotificationIntentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * The data used to update NotificationIntents.
     */
    data: XOR<NotificationIntentUpdateManyMutationInput, NotificationIntentUncheckedUpdateManyInput>
    /**
     * Filter which NotificationIntents to update
     */
    where?: NotificationIntentWhereInput
    /**
     * Limit how many NotificationIntents to update.
     */
    limit?: number
  }

  /**
   * NotificationIntent upsert
   */
  export type NotificationIntentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * The filter to search for the NotificationIntent to update in case it exists.
     */
    where: NotificationIntentWhereUniqueInput
    /**
     * In case the NotificationIntent found by the `where` argument doesn't exist, create a new NotificationIntent with this data.
     */
    create: XOR<NotificationIntentCreateInput, NotificationIntentUncheckedCreateInput>
    /**
     * In case the NotificationIntent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotificationIntentUpdateInput, NotificationIntentUncheckedUpdateInput>
  }

  /**
   * NotificationIntent delete
   */
  export type NotificationIntentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
    /**
     * Filter which NotificationIntent to delete.
     */
    where: NotificationIntentWhereUniqueInput
  }

  /**
   * NotificationIntent deleteMany
   */
  export type NotificationIntentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationIntents to delete
     */
    where?: NotificationIntentWhereInput
    /**
     * Limit how many NotificationIntents to delete.
     */
    limit?: number
  }

  /**
   * NotificationIntent.dispatches
   */
  export type NotificationIntent$dispatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    where?: ChannelDispatchWhereInput
    orderBy?: ChannelDispatchOrderByWithRelationInput | ChannelDispatchOrderByWithRelationInput[]
    cursor?: ChannelDispatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChannelDispatchScalarFieldEnum | ChannelDispatchScalarFieldEnum[]
  }

  /**
   * NotificationIntent without action
   */
  export type NotificationIntentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationIntent
     */
    select?: NotificationIntentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationIntent
     */
    omit?: NotificationIntentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationIntentInclude<ExtArgs> | null
  }


  /**
   * Model ChannelDispatch
   */

  export type AggregateChannelDispatch = {
    _count: ChannelDispatchCountAggregateOutputType | null
    _avg: ChannelDispatchAvgAggregateOutputType | null
    _sum: ChannelDispatchSumAggregateOutputType | null
    _min: ChannelDispatchMinAggregateOutputType | null
    _max: ChannelDispatchMaxAggregateOutputType | null
  }

  export type ChannelDispatchAvgAggregateOutputType = {
    attemptCount: number | null
  }

  export type ChannelDispatchSumAggregateOutputType = {
    attemptCount: number | null
  }

  export type ChannelDispatchMinAggregateOutputType = {
    id: string | null
    intentId: string | null
    channel: $Enums.NotificationChannel | null
    idempotencyKey: string | null
    providerMsgId: string | null
    status: $Enums.DispatchStatus | null
    attemptCount: number | null
    sentAt: Date | null
    receiptDeadlineAt: Date | null
    deliveredAt: Date | null
    updatedAt: Date | null
  }

  export type ChannelDispatchMaxAggregateOutputType = {
    id: string | null
    intentId: string | null
    channel: $Enums.NotificationChannel | null
    idempotencyKey: string | null
    providerMsgId: string | null
    status: $Enums.DispatchStatus | null
    attemptCount: number | null
    sentAt: Date | null
    receiptDeadlineAt: Date | null
    deliveredAt: Date | null
    updatedAt: Date | null
  }

  export type ChannelDispatchCountAggregateOutputType = {
    id: number
    intentId: number
    channel: number
    idempotencyKey: number
    providerMsgId: number
    status: number
    attemptCount: number
    sentAt: number
    receiptDeadlineAt: number
    deliveredAt: number
    updatedAt: number
    _all: number
  }


  export type ChannelDispatchAvgAggregateInputType = {
    attemptCount?: true
  }

  export type ChannelDispatchSumAggregateInputType = {
    attemptCount?: true
  }

  export type ChannelDispatchMinAggregateInputType = {
    id?: true
    intentId?: true
    channel?: true
    idempotencyKey?: true
    providerMsgId?: true
    status?: true
    attemptCount?: true
    sentAt?: true
    receiptDeadlineAt?: true
    deliveredAt?: true
    updatedAt?: true
  }

  export type ChannelDispatchMaxAggregateInputType = {
    id?: true
    intentId?: true
    channel?: true
    idempotencyKey?: true
    providerMsgId?: true
    status?: true
    attemptCount?: true
    sentAt?: true
    receiptDeadlineAt?: true
    deliveredAt?: true
    updatedAt?: true
  }

  export type ChannelDispatchCountAggregateInputType = {
    id?: true
    intentId?: true
    channel?: true
    idempotencyKey?: true
    providerMsgId?: true
    status?: true
    attemptCount?: true
    sentAt?: true
    receiptDeadlineAt?: true
    deliveredAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ChannelDispatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChannelDispatch to aggregate.
     */
    where?: ChannelDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChannelDispatches to fetch.
     */
    orderBy?: ChannelDispatchOrderByWithRelationInput | ChannelDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChannelDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChannelDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChannelDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChannelDispatches
    **/
    _count?: true | ChannelDispatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChannelDispatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChannelDispatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChannelDispatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChannelDispatchMaxAggregateInputType
  }

  export type GetChannelDispatchAggregateType<T extends ChannelDispatchAggregateArgs> = {
        [P in keyof T & keyof AggregateChannelDispatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChannelDispatch[P]>
      : GetScalarType<T[P], AggregateChannelDispatch[P]>
  }




  export type ChannelDispatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChannelDispatchWhereInput
    orderBy?: ChannelDispatchOrderByWithAggregationInput | ChannelDispatchOrderByWithAggregationInput[]
    by: ChannelDispatchScalarFieldEnum[] | ChannelDispatchScalarFieldEnum
    having?: ChannelDispatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChannelDispatchCountAggregateInputType | true
    _avg?: ChannelDispatchAvgAggregateInputType
    _sum?: ChannelDispatchSumAggregateInputType
    _min?: ChannelDispatchMinAggregateInputType
    _max?: ChannelDispatchMaxAggregateInputType
  }

  export type ChannelDispatchGroupByOutputType = {
    id: string
    intentId: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId: string | null
    status: $Enums.DispatchStatus
    attemptCount: number
    sentAt: Date | null
    receiptDeadlineAt: Date | null
    deliveredAt: Date | null
    updatedAt: Date
    _count: ChannelDispatchCountAggregateOutputType | null
    _avg: ChannelDispatchAvgAggregateOutputType | null
    _sum: ChannelDispatchSumAggregateOutputType | null
    _min: ChannelDispatchMinAggregateOutputType | null
    _max: ChannelDispatchMaxAggregateOutputType | null
  }

  type GetChannelDispatchGroupByPayload<T extends ChannelDispatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChannelDispatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChannelDispatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChannelDispatchGroupByOutputType[P]>
            : GetScalarType<T[P], ChannelDispatchGroupByOutputType[P]>
        }
      >
    >


  export type ChannelDispatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    intentId?: boolean
    channel?: boolean
    idempotencyKey?: boolean
    providerMsgId?: boolean
    status?: boolean
    attemptCount?: boolean
    sentAt?: boolean
    receiptDeadlineAt?: boolean
    deliveredAt?: boolean
    updatedAt?: boolean
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["channelDispatch"]>

  export type ChannelDispatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    intentId?: boolean
    channel?: boolean
    idempotencyKey?: boolean
    providerMsgId?: boolean
    status?: boolean
    attemptCount?: boolean
    sentAt?: boolean
    receiptDeadlineAt?: boolean
    deliveredAt?: boolean
    updatedAt?: boolean
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["channelDispatch"]>

  export type ChannelDispatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    intentId?: boolean
    channel?: boolean
    idempotencyKey?: boolean
    providerMsgId?: boolean
    status?: boolean
    attemptCount?: boolean
    sentAt?: boolean
    receiptDeadlineAt?: boolean
    deliveredAt?: boolean
    updatedAt?: boolean
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["channelDispatch"]>

  export type ChannelDispatchSelectScalar = {
    id?: boolean
    intentId?: boolean
    channel?: boolean
    idempotencyKey?: boolean
    providerMsgId?: boolean
    status?: boolean
    attemptCount?: boolean
    sentAt?: boolean
    receiptDeadlineAt?: boolean
    deliveredAt?: boolean
    updatedAt?: boolean
  }

  export type ChannelDispatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "intentId" | "channel" | "idempotencyKey" | "providerMsgId" | "status" | "attemptCount" | "sentAt" | "receiptDeadlineAt" | "deliveredAt" | "updatedAt", ExtArgs["result"]["channelDispatch"]>
  export type ChannelDispatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }
  export type ChannelDispatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }
  export type ChannelDispatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    intent?: boolean | NotificationIntentDefaultArgs<ExtArgs>
  }

  export type $ChannelDispatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChannelDispatch"
    objects: {
      intent: Prisma.$NotificationIntentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      intentId: string
      channel: $Enums.NotificationChannel
      idempotencyKey: string
      providerMsgId: string | null
      status: $Enums.DispatchStatus
      attemptCount: number
      sentAt: Date | null
      receiptDeadlineAt: Date | null
      deliveredAt: Date | null
      updatedAt: Date
    }, ExtArgs["result"]["channelDispatch"]>
    composites: {}
  }

  type ChannelDispatchGetPayload<S extends boolean | null | undefined | ChannelDispatchDefaultArgs> = $Result.GetResult<Prisma.$ChannelDispatchPayload, S>

  type ChannelDispatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChannelDispatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChannelDispatchCountAggregateInputType | true
    }

  export interface ChannelDispatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChannelDispatch'], meta: { name: 'ChannelDispatch' } }
    /**
     * Find zero or one ChannelDispatch that matches the filter.
     * @param {ChannelDispatchFindUniqueArgs} args - Arguments to find a ChannelDispatch
     * @example
     * // Get one ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChannelDispatchFindUniqueArgs>(args: SelectSubset<T, ChannelDispatchFindUniqueArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChannelDispatch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChannelDispatchFindUniqueOrThrowArgs} args - Arguments to find a ChannelDispatch
     * @example
     * // Get one ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChannelDispatchFindUniqueOrThrowArgs>(args: SelectSubset<T, ChannelDispatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChannelDispatch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchFindFirstArgs} args - Arguments to find a ChannelDispatch
     * @example
     * // Get one ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChannelDispatchFindFirstArgs>(args?: SelectSubset<T, ChannelDispatchFindFirstArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChannelDispatch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchFindFirstOrThrowArgs} args - Arguments to find a ChannelDispatch
     * @example
     * // Get one ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChannelDispatchFindFirstOrThrowArgs>(args?: SelectSubset<T, ChannelDispatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChannelDispatches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChannelDispatches
     * const channelDispatches = await prisma.channelDispatch.findMany()
     * 
     * // Get first 10 ChannelDispatches
     * const channelDispatches = await prisma.channelDispatch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const channelDispatchWithIdOnly = await prisma.channelDispatch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChannelDispatchFindManyArgs>(args?: SelectSubset<T, ChannelDispatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChannelDispatch.
     * @param {ChannelDispatchCreateArgs} args - Arguments to create a ChannelDispatch.
     * @example
     * // Create one ChannelDispatch
     * const ChannelDispatch = await prisma.channelDispatch.create({
     *   data: {
     *     // ... data to create a ChannelDispatch
     *   }
     * })
     * 
     */
    create<T extends ChannelDispatchCreateArgs>(args: SelectSubset<T, ChannelDispatchCreateArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChannelDispatches.
     * @param {ChannelDispatchCreateManyArgs} args - Arguments to create many ChannelDispatches.
     * @example
     * // Create many ChannelDispatches
     * const channelDispatch = await prisma.channelDispatch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChannelDispatchCreateManyArgs>(args?: SelectSubset<T, ChannelDispatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChannelDispatches and returns the data saved in the database.
     * @param {ChannelDispatchCreateManyAndReturnArgs} args - Arguments to create many ChannelDispatches.
     * @example
     * // Create many ChannelDispatches
     * const channelDispatch = await prisma.channelDispatch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChannelDispatches and only return the `id`
     * const channelDispatchWithIdOnly = await prisma.channelDispatch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChannelDispatchCreateManyAndReturnArgs>(args?: SelectSubset<T, ChannelDispatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChannelDispatch.
     * @param {ChannelDispatchDeleteArgs} args - Arguments to delete one ChannelDispatch.
     * @example
     * // Delete one ChannelDispatch
     * const ChannelDispatch = await prisma.channelDispatch.delete({
     *   where: {
     *     // ... filter to delete one ChannelDispatch
     *   }
     * })
     * 
     */
    delete<T extends ChannelDispatchDeleteArgs>(args: SelectSubset<T, ChannelDispatchDeleteArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChannelDispatch.
     * @param {ChannelDispatchUpdateArgs} args - Arguments to update one ChannelDispatch.
     * @example
     * // Update one ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChannelDispatchUpdateArgs>(args: SelectSubset<T, ChannelDispatchUpdateArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChannelDispatches.
     * @param {ChannelDispatchDeleteManyArgs} args - Arguments to filter ChannelDispatches to delete.
     * @example
     * // Delete a few ChannelDispatches
     * const { count } = await prisma.channelDispatch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChannelDispatchDeleteManyArgs>(args?: SelectSubset<T, ChannelDispatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChannelDispatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChannelDispatches
     * const channelDispatch = await prisma.channelDispatch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChannelDispatchUpdateManyArgs>(args: SelectSubset<T, ChannelDispatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChannelDispatches and returns the data updated in the database.
     * @param {ChannelDispatchUpdateManyAndReturnArgs} args - Arguments to update many ChannelDispatches.
     * @example
     * // Update many ChannelDispatches
     * const channelDispatch = await prisma.channelDispatch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChannelDispatches and only return the `id`
     * const channelDispatchWithIdOnly = await prisma.channelDispatch.updateManyAndReturn({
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
    updateManyAndReturn<T extends ChannelDispatchUpdateManyAndReturnArgs>(args: SelectSubset<T, ChannelDispatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChannelDispatch.
     * @param {ChannelDispatchUpsertArgs} args - Arguments to update or create a ChannelDispatch.
     * @example
     * // Update or create a ChannelDispatch
     * const channelDispatch = await prisma.channelDispatch.upsert({
     *   create: {
     *     // ... data to create a ChannelDispatch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChannelDispatch we want to update
     *   }
     * })
     */
    upsert<T extends ChannelDispatchUpsertArgs>(args: SelectSubset<T, ChannelDispatchUpsertArgs<ExtArgs>>): Prisma__ChannelDispatchClient<$Result.GetResult<Prisma.$ChannelDispatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChannelDispatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchCountArgs} args - Arguments to filter ChannelDispatches to count.
     * @example
     * // Count the number of ChannelDispatches
     * const count = await prisma.channelDispatch.count({
     *   where: {
     *     // ... the filter for the ChannelDispatches we want to count
     *   }
     * })
    **/
    count<T extends ChannelDispatchCountArgs>(
      args?: Subset<T, ChannelDispatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChannelDispatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChannelDispatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ChannelDispatchAggregateArgs>(args: Subset<T, ChannelDispatchAggregateArgs>): Prisma.PrismaPromise<GetChannelDispatchAggregateType<T>>

    /**
     * Group by ChannelDispatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChannelDispatchGroupByArgs} args - Group by arguments.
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
      T extends ChannelDispatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChannelDispatchGroupByArgs['orderBy'] }
        : { orderBy?: ChannelDispatchGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ChannelDispatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChannelDispatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChannelDispatch model
   */
  readonly fields: ChannelDispatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChannelDispatch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChannelDispatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    intent<T extends NotificationIntentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NotificationIntentDefaultArgs<ExtArgs>>): Prisma__NotificationIntentClient<$Result.GetResult<Prisma.$NotificationIntentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ChannelDispatch model
   */
  interface ChannelDispatchFieldRefs {
    readonly id: FieldRef<"ChannelDispatch", 'String'>
    readonly intentId: FieldRef<"ChannelDispatch", 'String'>
    readonly channel: FieldRef<"ChannelDispatch", 'NotificationChannel'>
    readonly idempotencyKey: FieldRef<"ChannelDispatch", 'String'>
    readonly providerMsgId: FieldRef<"ChannelDispatch", 'String'>
    readonly status: FieldRef<"ChannelDispatch", 'DispatchStatus'>
    readonly attemptCount: FieldRef<"ChannelDispatch", 'Int'>
    readonly sentAt: FieldRef<"ChannelDispatch", 'DateTime'>
    readonly receiptDeadlineAt: FieldRef<"ChannelDispatch", 'DateTime'>
    readonly deliveredAt: FieldRef<"ChannelDispatch", 'DateTime'>
    readonly updatedAt: FieldRef<"ChannelDispatch", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ChannelDispatch findUnique
   */
  export type ChannelDispatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter, which ChannelDispatch to fetch.
     */
    where: ChannelDispatchWhereUniqueInput
  }

  /**
   * ChannelDispatch findUniqueOrThrow
   */
  export type ChannelDispatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter, which ChannelDispatch to fetch.
     */
    where: ChannelDispatchWhereUniqueInput
  }

  /**
   * ChannelDispatch findFirst
   */
  export type ChannelDispatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter, which ChannelDispatch to fetch.
     */
    where?: ChannelDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChannelDispatches to fetch.
     */
    orderBy?: ChannelDispatchOrderByWithRelationInput | ChannelDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChannelDispatches.
     */
    cursor?: ChannelDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChannelDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChannelDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChannelDispatches.
     */
    distinct?: ChannelDispatchScalarFieldEnum | ChannelDispatchScalarFieldEnum[]
  }

  /**
   * ChannelDispatch findFirstOrThrow
   */
  export type ChannelDispatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter, which ChannelDispatch to fetch.
     */
    where?: ChannelDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChannelDispatches to fetch.
     */
    orderBy?: ChannelDispatchOrderByWithRelationInput | ChannelDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChannelDispatches.
     */
    cursor?: ChannelDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChannelDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChannelDispatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChannelDispatches.
     */
    distinct?: ChannelDispatchScalarFieldEnum | ChannelDispatchScalarFieldEnum[]
  }

  /**
   * ChannelDispatch findMany
   */
  export type ChannelDispatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter, which ChannelDispatches to fetch.
     */
    where?: ChannelDispatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChannelDispatches to fetch.
     */
    orderBy?: ChannelDispatchOrderByWithRelationInput | ChannelDispatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChannelDispatches.
     */
    cursor?: ChannelDispatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChannelDispatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChannelDispatches.
     */
    skip?: number
    distinct?: ChannelDispatchScalarFieldEnum | ChannelDispatchScalarFieldEnum[]
  }

  /**
   * ChannelDispatch create
   */
  export type ChannelDispatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * The data needed to create a ChannelDispatch.
     */
    data: XOR<ChannelDispatchCreateInput, ChannelDispatchUncheckedCreateInput>
  }

  /**
   * ChannelDispatch createMany
   */
  export type ChannelDispatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChannelDispatches.
     */
    data: ChannelDispatchCreateManyInput | ChannelDispatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ChannelDispatch createManyAndReturn
   */
  export type ChannelDispatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * The data used to create many ChannelDispatches.
     */
    data: ChannelDispatchCreateManyInput | ChannelDispatchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChannelDispatch update
   */
  export type ChannelDispatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * The data needed to update a ChannelDispatch.
     */
    data: XOR<ChannelDispatchUpdateInput, ChannelDispatchUncheckedUpdateInput>
    /**
     * Choose, which ChannelDispatch to update.
     */
    where: ChannelDispatchWhereUniqueInput
  }

  /**
   * ChannelDispatch updateMany
   */
  export type ChannelDispatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChannelDispatches.
     */
    data: XOR<ChannelDispatchUpdateManyMutationInput, ChannelDispatchUncheckedUpdateManyInput>
    /**
     * Filter which ChannelDispatches to update
     */
    where?: ChannelDispatchWhereInput
    /**
     * Limit how many ChannelDispatches to update.
     */
    limit?: number
  }

  /**
   * ChannelDispatch updateManyAndReturn
   */
  export type ChannelDispatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * The data used to update ChannelDispatches.
     */
    data: XOR<ChannelDispatchUpdateManyMutationInput, ChannelDispatchUncheckedUpdateManyInput>
    /**
     * Filter which ChannelDispatches to update
     */
    where?: ChannelDispatchWhereInput
    /**
     * Limit how many ChannelDispatches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChannelDispatch upsert
   */
  export type ChannelDispatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * The filter to search for the ChannelDispatch to update in case it exists.
     */
    where: ChannelDispatchWhereUniqueInput
    /**
     * In case the ChannelDispatch found by the `where` argument doesn't exist, create a new ChannelDispatch with this data.
     */
    create: XOR<ChannelDispatchCreateInput, ChannelDispatchUncheckedCreateInput>
    /**
     * In case the ChannelDispatch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChannelDispatchUpdateInput, ChannelDispatchUncheckedUpdateInput>
  }

  /**
   * ChannelDispatch delete
   */
  export type ChannelDispatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
    /**
     * Filter which ChannelDispatch to delete.
     */
    where: ChannelDispatchWhereUniqueInput
  }

  /**
   * ChannelDispatch deleteMany
   */
  export type ChannelDispatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChannelDispatches to delete
     */
    where?: ChannelDispatchWhereInput
    /**
     * Limit how many ChannelDispatches to delete.
     */
    limit?: number
  }

  /**
   * ChannelDispatch without action
   */
  export type ChannelDispatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChannelDispatch
     */
    select?: ChannelDispatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChannelDispatch
     */
    omit?: ChannelDispatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChannelDispatchInclude<ExtArgs> | null
  }


  /**
   * Model DepartmentEndpoint
   */

  export type AggregateDepartmentEndpoint = {
    _count: DepartmentEndpointCountAggregateOutputType | null
    _min: DepartmentEndpointMinAggregateOutputType | null
    _max: DepartmentEndpointMaxAggregateOutputType | null
  }

  export type DepartmentEndpointMinAggregateOutputType = {
    departmentId: string | null
    webhookUrl: string | null
    hmacSecretEnv: string | null
  }

  export type DepartmentEndpointMaxAggregateOutputType = {
    departmentId: string | null
    webhookUrl: string | null
    hmacSecretEnv: string | null
  }

  export type DepartmentEndpointCountAggregateOutputType = {
    departmentId: number
    webhookUrl: number
    hmacSecretEnv: number
    _all: number
  }


  export type DepartmentEndpointMinAggregateInputType = {
    departmentId?: true
    webhookUrl?: true
    hmacSecretEnv?: true
  }

  export type DepartmentEndpointMaxAggregateInputType = {
    departmentId?: true
    webhookUrl?: true
    hmacSecretEnv?: true
  }

  export type DepartmentEndpointCountAggregateInputType = {
    departmentId?: true
    webhookUrl?: true
    hmacSecretEnv?: true
    _all?: true
  }

  export type DepartmentEndpointAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentEndpoint to aggregate.
     */
    where?: DepartmentEndpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentEndpoints to fetch.
     */
    orderBy?: DepartmentEndpointOrderByWithRelationInput | DepartmentEndpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartmentEndpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentEndpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentEndpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepartmentEndpoints
    **/
    _count?: true | DepartmentEndpointCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentEndpointMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentEndpointMaxAggregateInputType
  }

  export type GetDepartmentEndpointAggregateType<T extends DepartmentEndpointAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartmentEndpoint]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartmentEndpoint[P]>
      : GetScalarType<T[P], AggregateDepartmentEndpoint[P]>
  }




  export type DepartmentEndpointGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentEndpointWhereInput
    orderBy?: DepartmentEndpointOrderByWithAggregationInput | DepartmentEndpointOrderByWithAggregationInput[]
    by: DepartmentEndpointScalarFieldEnum[] | DepartmentEndpointScalarFieldEnum
    having?: DepartmentEndpointScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartmentEndpointCountAggregateInputType | true
    _min?: DepartmentEndpointMinAggregateInputType
    _max?: DepartmentEndpointMaxAggregateInputType
  }

  export type DepartmentEndpointGroupByOutputType = {
    departmentId: string
    webhookUrl: string
    hmacSecretEnv: string
    _count: DepartmentEndpointCountAggregateOutputType | null
    _min: DepartmentEndpointMinAggregateOutputType | null
    _max: DepartmentEndpointMaxAggregateOutputType | null
  }

  type GetDepartmentEndpointGroupByPayload<T extends DepartmentEndpointGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartmentEndpointGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartmentEndpointGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartmentEndpointGroupByOutputType[P]>
            : GetScalarType<T[P], DepartmentEndpointGroupByOutputType[P]>
        }
      >
    >


  export type DepartmentEndpointSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    webhookUrl?: boolean
    hmacSecretEnv?: boolean
  }, ExtArgs["result"]["departmentEndpoint"]>

  export type DepartmentEndpointSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    webhookUrl?: boolean
    hmacSecretEnv?: boolean
  }, ExtArgs["result"]["departmentEndpoint"]>

  export type DepartmentEndpointSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    departmentId?: boolean
    webhookUrl?: boolean
    hmacSecretEnv?: boolean
  }, ExtArgs["result"]["departmentEndpoint"]>

  export type DepartmentEndpointSelectScalar = {
    departmentId?: boolean
    webhookUrl?: boolean
    hmacSecretEnv?: boolean
  }

  export type DepartmentEndpointOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"departmentId" | "webhookUrl" | "hmacSecretEnv", ExtArgs["result"]["departmentEndpoint"]>

  export type $DepartmentEndpointPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepartmentEndpoint"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      departmentId: string
      webhookUrl: string
      hmacSecretEnv: string
    }, ExtArgs["result"]["departmentEndpoint"]>
    composites: {}
  }

  type DepartmentEndpointGetPayload<S extends boolean | null | undefined | DepartmentEndpointDefaultArgs> = $Result.GetResult<Prisma.$DepartmentEndpointPayload, S>

  type DepartmentEndpointCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartmentEndpointFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartmentEndpointCountAggregateInputType | true
    }

  export interface DepartmentEndpointDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepartmentEndpoint'], meta: { name: 'DepartmentEndpoint' } }
    /**
     * Find zero or one DepartmentEndpoint that matches the filter.
     * @param {DepartmentEndpointFindUniqueArgs} args - Arguments to find a DepartmentEndpoint
     * @example
     * // Get one DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentEndpointFindUniqueArgs>(args: SelectSubset<T, DepartmentEndpointFindUniqueArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepartmentEndpoint that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentEndpointFindUniqueOrThrowArgs} args - Arguments to find a DepartmentEndpoint
     * @example
     * // Get one DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentEndpointFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartmentEndpointFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentEndpoint that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointFindFirstArgs} args - Arguments to find a DepartmentEndpoint
     * @example
     * // Get one DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentEndpointFindFirstArgs>(args?: SelectSubset<T, DepartmentEndpointFindFirstArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentEndpoint that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointFindFirstOrThrowArgs} args - Arguments to find a DepartmentEndpoint
     * @example
     * // Get one DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentEndpointFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartmentEndpointFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepartmentEndpoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepartmentEndpoints
     * const departmentEndpoints = await prisma.departmentEndpoint.findMany()
     * 
     * // Get first 10 DepartmentEndpoints
     * const departmentEndpoints = await prisma.departmentEndpoint.findMany({ take: 10 })
     * 
     * // Only select the `departmentId`
     * const departmentEndpointWithDepartmentIdOnly = await prisma.departmentEndpoint.findMany({ select: { departmentId: true } })
     * 
     */
    findMany<T extends DepartmentEndpointFindManyArgs>(args?: SelectSubset<T, DepartmentEndpointFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepartmentEndpoint.
     * @param {DepartmentEndpointCreateArgs} args - Arguments to create a DepartmentEndpoint.
     * @example
     * // Create one DepartmentEndpoint
     * const DepartmentEndpoint = await prisma.departmentEndpoint.create({
     *   data: {
     *     // ... data to create a DepartmentEndpoint
     *   }
     * })
     * 
     */
    create<T extends DepartmentEndpointCreateArgs>(args: SelectSubset<T, DepartmentEndpointCreateArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepartmentEndpoints.
     * @param {DepartmentEndpointCreateManyArgs} args - Arguments to create many DepartmentEndpoints.
     * @example
     * // Create many DepartmentEndpoints
     * const departmentEndpoint = await prisma.departmentEndpoint.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartmentEndpointCreateManyArgs>(args?: SelectSubset<T, DepartmentEndpointCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepartmentEndpoints and returns the data saved in the database.
     * @param {DepartmentEndpointCreateManyAndReturnArgs} args - Arguments to create many DepartmentEndpoints.
     * @example
     * // Create many DepartmentEndpoints
     * const departmentEndpoint = await prisma.departmentEndpoint.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepartmentEndpoints and only return the `departmentId`
     * const departmentEndpointWithDepartmentIdOnly = await prisma.departmentEndpoint.createManyAndReturn({
     *   select: { departmentId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartmentEndpointCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartmentEndpointCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepartmentEndpoint.
     * @param {DepartmentEndpointDeleteArgs} args - Arguments to delete one DepartmentEndpoint.
     * @example
     * // Delete one DepartmentEndpoint
     * const DepartmentEndpoint = await prisma.departmentEndpoint.delete({
     *   where: {
     *     // ... filter to delete one DepartmentEndpoint
     *   }
     * })
     * 
     */
    delete<T extends DepartmentEndpointDeleteArgs>(args: SelectSubset<T, DepartmentEndpointDeleteArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepartmentEndpoint.
     * @param {DepartmentEndpointUpdateArgs} args - Arguments to update one DepartmentEndpoint.
     * @example
     * // Update one DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartmentEndpointUpdateArgs>(args: SelectSubset<T, DepartmentEndpointUpdateArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepartmentEndpoints.
     * @param {DepartmentEndpointDeleteManyArgs} args - Arguments to filter DepartmentEndpoints to delete.
     * @example
     * // Delete a few DepartmentEndpoints
     * const { count } = await prisma.departmentEndpoint.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartmentEndpointDeleteManyArgs>(args?: SelectSubset<T, DepartmentEndpointDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentEndpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepartmentEndpoints
     * const departmentEndpoint = await prisma.departmentEndpoint.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartmentEndpointUpdateManyArgs>(args: SelectSubset<T, DepartmentEndpointUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentEndpoints and returns the data updated in the database.
     * @param {DepartmentEndpointUpdateManyAndReturnArgs} args - Arguments to update many DepartmentEndpoints.
     * @example
     * // Update many DepartmentEndpoints
     * const departmentEndpoint = await prisma.departmentEndpoint.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepartmentEndpoints and only return the `departmentId`
     * const departmentEndpointWithDepartmentIdOnly = await prisma.departmentEndpoint.updateManyAndReturn({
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
    updateManyAndReturn<T extends DepartmentEndpointUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartmentEndpointUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepartmentEndpoint.
     * @param {DepartmentEndpointUpsertArgs} args - Arguments to update or create a DepartmentEndpoint.
     * @example
     * // Update or create a DepartmentEndpoint
     * const departmentEndpoint = await prisma.departmentEndpoint.upsert({
     *   create: {
     *     // ... data to create a DepartmentEndpoint
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepartmentEndpoint we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentEndpointUpsertArgs>(args: SelectSubset<T, DepartmentEndpointUpsertArgs<ExtArgs>>): Prisma__DepartmentEndpointClient<$Result.GetResult<Prisma.$DepartmentEndpointPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepartmentEndpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointCountArgs} args - Arguments to filter DepartmentEndpoints to count.
     * @example
     * // Count the number of DepartmentEndpoints
     * const count = await prisma.departmentEndpoint.count({
     *   where: {
     *     // ... the filter for the DepartmentEndpoints we want to count
     *   }
     * })
    **/
    count<T extends DepartmentEndpointCountArgs>(
      args?: Subset<T, DepartmentEndpointCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartmentEndpointCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepartmentEndpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentEndpointAggregateArgs>(args: Subset<T, DepartmentEndpointAggregateArgs>): Prisma.PrismaPromise<GetDepartmentEndpointAggregateType<T>>

    /**
     * Group by DepartmentEndpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentEndpointGroupByArgs} args - Group by arguments.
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
      T extends DepartmentEndpointGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartmentEndpointGroupByArgs['orderBy'] }
        : { orderBy?: DepartmentEndpointGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DepartmentEndpointGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentEndpointGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepartmentEndpoint model
   */
  readonly fields: DepartmentEndpointFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepartmentEndpoint.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartmentEndpointClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the DepartmentEndpoint model
   */
  interface DepartmentEndpointFieldRefs {
    readonly departmentId: FieldRef<"DepartmentEndpoint", 'String'>
    readonly webhookUrl: FieldRef<"DepartmentEndpoint", 'String'>
    readonly hmacSecretEnv: FieldRef<"DepartmentEndpoint", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DepartmentEndpoint findUnique
   */
  export type DepartmentEndpointFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentEndpoint to fetch.
     */
    where: DepartmentEndpointWhereUniqueInput
  }

  /**
   * DepartmentEndpoint findUniqueOrThrow
   */
  export type DepartmentEndpointFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentEndpoint to fetch.
     */
    where: DepartmentEndpointWhereUniqueInput
  }

  /**
   * DepartmentEndpoint findFirst
   */
  export type DepartmentEndpointFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentEndpoint to fetch.
     */
    where?: DepartmentEndpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentEndpoints to fetch.
     */
    orderBy?: DepartmentEndpointOrderByWithRelationInput | DepartmentEndpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentEndpoints.
     */
    cursor?: DepartmentEndpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentEndpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentEndpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentEndpoints.
     */
    distinct?: DepartmentEndpointScalarFieldEnum | DepartmentEndpointScalarFieldEnum[]
  }

  /**
   * DepartmentEndpoint findFirstOrThrow
   */
  export type DepartmentEndpointFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentEndpoint to fetch.
     */
    where?: DepartmentEndpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentEndpoints to fetch.
     */
    orderBy?: DepartmentEndpointOrderByWithRelationInput | DepartmentEndpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentEndpoints.
     */
    cursor?: DepartmentEndpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentEndpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentEndpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentEndpoints.
     */
    distinct?: DepartmentEndpointScalarFieldEnum | DepartmentEndpointScalarFieldEnum[]
  }

  /**
   * DepartmentEndpoint findMany
   */
  export type DepartmentEndpointFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentEndpoints to fetch.
     */
    where?: DepartmentEndpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentEndpoints to fetch.
     */
    orderBy?: DepartmentEndpointOrderByWithRelationInput | DepartmentEndpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepartmentEndpoints.
     */
    cursor?: DepartmentEndpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentEndpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentEndpoints.
     */
    skip?: number
    distinct?: DepartmentEndpointScalarFieldEnum | DepartmentEndpointScalarFieldEnum[]
  }

  /**
   * DepartmentEndpoint create
   */
  export type DepartmentEndpointCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * The data needed to create a DepartmentEndpoint.
     */
    data: XOR<DepartmentEndpointCreateInput, DepartmentEndpointUncheckedCreateInput>
  }

  /**
   * DepartmentEndpoint createMany
   */
  export type DepartmentEndpointCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepartmentEndpoints.
     */
    data: DepartmentEndpointCreateManyInput | DepartmentEndpointCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentEndpoint createManyAndReturn
   */
  export type DepartmentEndpointCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * The data used to create many DepartmentEndpoints.
     */
    data: DepartmentEndpointCreateManyInput | DepartmentEndpointCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentEndpoint update
   */
  export type DepartmentEndpointUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * The data needed to update a DepartmentEndpoint.
     */
    data: XOR<DepartmentEndpointUpdateInput, DepartmentEndpointUncheckedUpdateInput>
    /**
     * Choose, which DepartmentEndpoint to update.
     */
    where: DepartmentEndpointWhereUniqueInput
  }

  /**
   * DepartmentEndpoint updateMany
   */
  export type DepartmentEndpointUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepartmentEndpoints.
     */
    data: XOR<DepartmentEndpointUpdateManyMutationInput, DepartmentEndpointUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentEndpoints to update
     */
    where?: DepartmentEndpointWhereInput
    /**
     * Limit how many DepartmentEndpoints to update.
     */
    limit?: number
  }

  /**
   * DepartmentEndpoint updateManyAndReturn
   */
  export type DepartmentEndpointUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * The data used to update DepartmentEndpoints.
     */
    data: XOR<DepartmentEndpointUpdateManyMutationInput, DepartmentEndpointUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentEndpoints to update
     */
    where?: DepartmentEndpointWhereInput
    /**
     * Limit how many DepartmentEndpoints to update.
     */
    limit?: number
  }

  /**
   * DepartmentEndpoint upsert
   */
  export type DepartmentEndpointUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * The filter to search for the DepartmentEndpoint to update in case it exists.
     */
    where: DepartmentEndpointWhereUniqueInput
    /**
     * In case the DepartmentEndpoint found by the `where` argument doesn't exist, create a new DepartmentEndpoint with this data.
     */
    create: XOR<DepartmentEndpointCreateInput, DepartmentEndpointUncheckedCreateInput>
    /**
     * In case the DepartmentEndpoint was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartmentEndpointUpdateInput, DepartmentEndpointUncheckedUpdateInput>
  }

  /**
   * DepartmentEndpoint delete
   */
  export type DepartmentEndpointDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
    /**
     * Filter which DepartmentEndpoint to delete.
     */
    where: DepartmentEndpointWhereUniqueInput
  }

  /**
   * DepartmentEndpoint deleteMany
   */
  export type DepartmentEndpointDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentEndpoints to delete
     */
    where?: DepartmentEndpointWhereInput
    /**
     * Limit how many DepartmentEndpoints to delete.
     */
    limit?: number
  }

  /**
   * DepartmentEndpoint without action
   */
  export type DepartmentEndpointDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentEndpoint
     */
    select?: DepartmentEndpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentEndpoint
     */
    omit?: DepartmentEndpointOmit<ExtArgs> | null
  }


  /**
   * Model DepartmentDelivery
   */

  export type AggregateDepartmentDelivery = {
    _count: DepartmentDeliveryCountAggregateOutputType | null
    _avg: DepartmentDeliveryAvgAggregateOutputType | null
    _sum: DepartmentDeliverySumAggregateOutputType | null
    _min: DepartmentDeliveryMinAggregateOutputType | null
    _max: DepartmentDeliveryMaxAggregateOutputType | null
  }

  export type DepartmentDeliveryAvgAggregateOutputType = {
    revisionNumber: number | null
    attemptCount: number | null
  }

  export type DepartmentDeliverySumAggregateOutputType = {
    revisionNumber: number | null
    attemptCount: number | null
  }

  export type DepartmentDeliveryMinAggregateOutputType = {
    id: string | null
    departmentId: string | null
    sourceEventId: string | null
    revisionNumber: number | null
    idempotencyKey: string | null
    status: $Enums.DeptDeliveryStatus | null
    attemptCount: number | null
    nextRetryAt: Date | null
    lastError: string | null
    deliveredAt: Date | null
    createdAt: Date | null
  }

  export type DepartmentDeliveryMaxAggregateOutputType = {
    id: string | null
    departmentId: string | null
    sourceEventId: string | null
    revisionNumber: number | null
    idempotencyKey: string | null
    status: $Enums.DeptDeliveryStatus | null
    attemptCount: number | null
    nextRetryAt: Date | null
    lastError: string | null
    deliveredAt: Date | null
    createdAt: Date | null
  }

  export type DepartmentDeliveryCountAggregateOutputType = {
    id: number
    departmentId: number
    sourceEventId: number
    revisionNumber: number
    idempotencyKey: number
    payloadJson: number
    status: number
    attemptCount: number
    nextRetryAt: number
    lastError: number
    deliveredAt: number
    createdAt: number
    _all: number
  }


  export type DepartmentDeliveryAvgAggregateInputType = {
    revisionNumber?: true
    attemptCount?: true
  }

  export type DepartmentDeliverySumAggregateInputType = {
    revisionNumber?: true
    attemptCount?: true
  }

  export type DepartmentDeliveryMinAggregateInputType = {
    id?: true
    departmentId?: true
    sourceEventId?: true
    revisionNumber?: true
    idempotencyKey?: true
    status?: true
    attemptCount?: true
    nextRetryAt?: true
    lastError?: true
    deliveredAt?: true
    createdAt?: true
  }

  export type DepartmentDeliveryMaxAggregateInputType = {
    id?: true
    departmentId?: true
    sourceEventId?: true
    revisionNumber?: true
    idempotencyKey?: true
    status?: true
    attemptCount?: true
    nextRetryAt?: true
    lastError?: true
    deliveredAt?: true
    createdAt?: true
  }

  export type DepartmentDeliveryCountAggregateInputType = {
    id?: true
    departmentId?: true
    sourceEventId?: true
    revisionNumber?: true
    idempotencyKey?: true
    payloadJson?: true
    status?: true
    attemptCount?: true
    nextRetryAt?: true
    lastError?: true
    deliveredAt?: true
    createdAt?: true
    _all?: true
  }

  export type DepartmentDeliveryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentDelivery to aggregate.
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentDeliveries to fetch.
     */
    orderBy?: DepartmentDeliveryOrderByWithRelationInput | DepartmentDeliveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartmentDeliveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentDeliveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentDeliveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepartmentDeliveries
    **/
    _count?: true | DepartmentDeliveryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepartmentDeliveryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepartmentDeliverySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentDeliveryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentDeliveryMaxAggregateInputType
  }

  export type GetDepartmentDeliveryAggregateType<T extends DepartmentDeliveryAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartmentDelivery]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartmentDelivery[P]>
      : GetScalarType<T[P], AggregateDepartmentDelivery[P]>
  }




  export type DepartmentDeliveryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentDeliveryWhereInput
    orderBy?: DepartmentDeliveryOrderByWithAggregationInput | DepartmentDeliveryOrderByWithAggregationInput[]
    by: DepartmentDeliveryScalarFieldEnum[] | DepartmentDeliveryScalarFieldEnum
    having?: DepartmentDeliveryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartmentDeliveryCountAggregateInputType | true
    _avg?: DepartmentDeliveryAvgAggregateInputType
    _sum?: DepartmentDeliverySumAggregateInputType
    _min?: DepartmentDeliveryMinAggregateInputType
    _max?: DepartmentDeliveryMaxAggregateInputType
  }

  export type DepartmentDeliveryGroupByOutputType = {
    id: string
    departmentId: string
    sourceEventId: string
    revisionNumber: number
    idempotencyKey: string
    payloadJson: JsonValue
    status: $Enums.DeptDeliveryStatus
    attemptCount: number
    nextRetryAt: Date | null
    lastError: string | null
    deliveredAt: Date | null
    createdAt: Date
    _count: DepartmentDeliveryCountAggregateOutputType | null
    _avg: DepartmentDeliveryAvgAggregateOutputType | null
    _sum: DepartmentDeliverySumAggregateOutputType | null
    _min: DepartmentDeliveryMinAggregateOutputType | null
    _max: DepartmentDeliveryMaxAggregateOutputType | null
  }

  type GetDepartmentDeliveryGroupByPayload<T extends DepartmentDeliveryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartmentDeliveryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartmentDeliveryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartmentDeliveryGroupByOutputType[P]>
            : GetScalarType<T[P], DepartmentDeliveryGroupByOutputType[P]>
        }
      >
    >


  export type DepartmentDeliverySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    departmentId?: boolean
    sourceEventId?: boolean
    revisionNumber?: boolean
    idempotencyKey?: boolean
    payloadJson?: boolean
    status?: boolean
    attemptCount?: boolean
    nextRetryAt?: boolean
    lastError?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["departmentDelivery"]>

  export type DepartmentDeliverySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    departmentId?: boolean
    sourceEventId?: boolean
    revisionNumber?: boolean
    idempotencyKey?: boolean
    payloadJson?: boolean
    status?: boolean
    attemptCount?: boolean
    nextRetryAt?: boolean
    lastError?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["departmentDelivery"]>

  export type DepartmentDeliverySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    departmentId?: boolean
    sourceEventId?: boolean
    revisionNumber?: boolean
    idempotencyKey?: boolean
    payloadJson?: boolean
    status?: boolean
    attemptCount?: boolean
    nextRetryAt?: boolean
    lastError?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["departmentDelivery"]>

  export type DepartmentDeliverySelectScalar = {
    id?: boolean
    departmentId?: boolean
    sourceEventId?: boolean
    revisionNumber?: boolean
    idempotencyKey?: boolean
    payloadJson?: boolean
    status?: boolean
    attemptCount?: boolean
    nextRetryAt?: boolean
    lastError?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
  }

  export type DepartmentDeliveryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "departmentId" | "sourceEventId" | "revisionNumber" | "idempotencyKey" | "payloadJson" | "status" | "attemptCount" | "nextRetryAt" | "lastError" | "deliveredAt" | "createdAt", ExtArgs["result"]["departmentDelivery"]>

  export type $DepartmentDeliveryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepartmentDelivery"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      departmentId: string
      sourceEventId: string
      revisionNumber: number
      idempotencyKey: string
      payloadJson: Prisma.JsonValue
      status: $Enums.DeptDeliveryStatus
      attemptCount: number
      nextRetryAt: Date | null
      lastError: string | null
      deliveredAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["departmentDelivery"]>
    composites: {}
  }

  type DepartmentDeliveryGetPayload<S extends boolean | null | undefined | DepartmentDeliveryDefaultArgs> = $Result.GetResult<Prisma.$DepartmentDeliveryPayload, S>

  type DepartmentDeliveryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartmentDeliveryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartmentDeliveryCountAggregateInputType | true
    }

  export interface DepartmentDeliveryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepartmentDelivery'], meta: { name: 'DepartmentDelivery' } }
    /**
     * Find zero or one DepartmentDelivery that matches the filter.
     * @param {DepartmentDeliveryFindUniqueArgs} args - Arguments to find a DepartmentDelivery
     * @example
     * // Get one DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentDeliveryFindUniqueArgs>(args: SelectSubset<T, DepartmentDeliveryFindUniqueArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepartmentDelivery that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentDeliveryFindUniqueOrThrowArgs} args - Arguments to find a DepartmentDelivery
     * @example
     * // Get one DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentDeliveryFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartmentDeliveryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentDelivery that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryFindFirstArgs} args - Arguments to find a DepartmentDelivery
     * @example
     * // Get one DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentDeliveryFindFirstArgs>(args?: SelectSubset<T, DepartmentDeliveryFindFirstArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartmentDelivery that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryFindFirstOrThrowArgs} args - Arguments to find a DepartmentDelivery
     * @example
     * // Get one DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentDeliveryFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartmentDeliveryFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepartmentDeliveries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepartmentDeliveries
     * const departmentDeliveries = await prisma.departmentDelivery.findMany()
     * 
     * // Get first 10 DepartmentDeliveries
     * const departmentDeliveries = await prisma.departmentDelivery.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const departmentDeliveryWithIdOnly = await prisma.departmentDelivery.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DepartmentDeliveryFindManyArgs>(args?: SelectSubset<T, DepartmentDeliveryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepartmentDelivery.
     * @param {DepartmentDeliveryCreateArgs} args - Arguments to create a DepartmentDelivery.
     * @example
     * // Create one DepartmentDelivery
     * const DepartmentDelivery = await prisma.departmentDelivery.create({
     *   data: {
     *     // ... data to create a DepartmentDelivery
     *   }
     * })
     * 
     */
    create<T extends DepartmentDeliveryCreateArgs>(args: SelectSubset<T, DepartmentDeliveryCreateArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepartmentDeliveries.
     * @param {DepartmentDeliveryCreateManyArgs} args - Arguments to create many DepartmentDeliveries.
     * @example
     * // Create many DepartmentDeliveries
     * const departmentDelivery = await prisma.departmentDelivery.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartmentDeliveryCreateManyArgs>(args?: SelectSubset<T, DepartmentDeliveryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepartmentDeliveries and returns the data saved in the database.
     * @param {DepartmentDeliveryCreateManyAndReturnArgs} args - Arguments to create many DepartmentDeliveries.
     * @example
     * // Create many DepartmentDeliveries
     * const departmentDelivery = await prisma.departmentDelivery.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepartmentDeliveries and only return the `id`
     * const departmentDeliveryWithIdOnly = await prisma.departmentDelivery.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartmentDeliveryCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartmentDeliveryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepartmentDelivery.
     * @param {DepartmentDeliveryDeleteArgs} args - Arguments to delete one DepartmentDelivery.
     * @example
     * // Delete one DepartmentDelivery
     * const DepartmentDelivery = await prisma.departmentDelivery.delete({
     *   where: {
     *     // ... filter to delete one DepartmentDelivery
     *   }
     * })
     * 
     */
    delete<T extends DepartmentDeliveryDeleteArgs>(args: SelectSubset<T, DepartmentDeliveryDeleteArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepartmentDelivery.
     * @param {DepartmentDeliveryUpdateArgs} args - Arguments to update one DepartmentDelivery.
     * @example
     * // Update one DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartmentDeliveryUpdateArgs>(args: SelectSubset<T, DepartmentDeliveryUpdateArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepartmentDeliveries.
     * @param {DepartmentDeliveryDeleteManyArgs} args - Arguments to filter DepartmentDeliveries to delete.
     * @example
     * // Delete a few DepartmentDeliveries
     * const { count } = await prisma.departmentDelivery.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartmentDeliveryDeleteManyArgs>(args?: SelectSubset<T, DepartmentDeliveryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentDeliveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepartmentDeliveries
     * const departmentDelivery = await prisma.departmentDelivery.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartmentDeliveryUpdateManyArgs>(args: SelectSubset<T, DepartmentDeliveryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartmentDeliveries and returns the data updated in the database.
     * @param {DepartmentDeliveryUpdateManyAndReturnArgs} args - Arguments to update many DepartmentDeliveries.
     * @example
     * // Update many DepartmentDeliveries
     * const departmentDelivery = await prisma.departmentDelivery.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepartmentDeliveries and only return the `id`
     * const departmentDeliveryWithIdOnly = await prisma.departmentDelivery.updateManyAndReturn({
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
    updateManyAndReturn<T extends DepartmentDeliveryUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartmentDeliveryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepartmentDelivery.
     * @param {DepartmentDeliveryUpsertArgs} args - Arguments to update or create a DepartmentDelivery.
     * @example
     * // Update or create a DepartmentDelivery
     * const departmentDelivery = await prisma.departmentDelivery.upsert({
     *   create: {
     *     // ... data to create a DepartmentDelivery
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepartmentDelivery we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentDeliveryUpsertArgs>(args: SelectSubset<T, DepartmentDeliveryUpsertArgs<ExtArgs>>): Prisma__DepartmentDeliveryClient<$Result.GetResult<Prisma.$DepartmentDeliveryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepartmentDeliveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryCountArgs} args - Arguments to filter DepartmentDeliveries to count.
     * @example
     * // Count the number of DepartmentDeliveries
     * const count = await prisma.departmentDelivery.count({
     *   where: {
     *     // ... the filter for the DepartmentDeliveries we want to count
     *   }
     * })
    **/
    count<T extends DepartmentDeliveryCountArgs>(
      args?: Subset<T, DepartmentDeliveryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartmentDeliveryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepartmentDelivery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentDeliveryAggregateArgs>(args: Subset<T, DepartmentDeliveryAggregateArgs>): Prisma.PrismaPromise<GetDepartmentDeliveryAggregateType<T>>

    /**
     * Group by DepartmentDelivery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentDeliveryGroupByArgs} args - Group by arguments.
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
      T extends DepartmentDeliveryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartmentDeliveryGroupByArgs['orderBy'] }
        : { orderBy?: DepartmentDeliveryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DepartmentDeliveryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentDeliveryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepartmentDelivery model
   */
  readonly fields: DepartmentDeliveryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepartmentDelivery.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartmentDeliveryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the DepartmentDelivery model
   */
  interface DepartmentDeliveryFieldRefs {
    readonly id: FieldRef<"DepartmentDelivery", 'String'>
    readonly departmentId: FieldRef<"DepartmentDelivery", 'String'>
    readonly sourceEventId: FieldRef<"DepartmentDelivery", 'String'>
    readonly revisionNumber: FieldRef<"DepartmentDelivery", 'Int'>
    readonly idempotencyKey: FieldRef<"DepartmentDelivery", 'String'>
    readonly payloadJson: FieldRef<"DepartmentDelivery", 'Json'>
    readonly status: FieldRef<"DepartmentDelivery", 'DeptDeliveryStatus'>
    readonly attemptCount: FieldRef<"DepartmentDelivery", 'Int'>
    readonly nextRetryAt: FieldRef<"DepartmentDelivery", 'DateTime'>
    readonly lastError: FieldRef<"DepartmentDelivery", 'String'>
    readonly deliveredAt: FieldRef<"DepartmentDelivery", 'DateTime'>
    readonly createdAt: FieldRef<"DepartmentDelivery", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DepartmentDelivery findUnique
   */
  export type DepartmentDeliveryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentDelivery to fetch.
     */
    where: DepartmentDeliveryWhereUniqueInput
  }

  /**
   * DepartmentDelivery findUniqueOrThrow
   */
  export type DepartmentDeliveryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentDelivery to fetch.
     */
    where: DepartmentDeliveryWhereUniqueInput
  }

  /**
   * DepartmentDelivery findFirst
   */
  export type DepartmentDeliveryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentDelivery to fetch.
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentDeliveries to fetch.
     */
    orderBy?: DepartmentDeliveryOrderByWithRelationInput | DepartmentDeliveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentDeliveries.
     */
    cursor?: DepartmentDeliveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentDeliveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentDeliveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentDeliveries.
     */
    distinct?: DepartmentDeliveryScalarFieldEnum | DepartmentDeliveryScalarFieldEnum[]
  }

  /**
   * DepartmentDelivery findFirstOrThrow
   */
  export type DepartmentDeliveryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentDelivery to fetch.
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentDeliveries to fetch.
     */
    orderBy?: DepartmentDeliveryOrderByWithRelationInput | DepartmentDeliveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartmentDeliveries.
     */
    cursor?: DepartmentDeliveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentDeliveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentDeliveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartmentDeliveries.
     */
    distinct?: DepartmentDeliveryScalarFieldEnum | DepartmentDeliveryScalarFieldEnum[]
  }

  /**
   * DepartmentDelivery findMany
   */
  export type DepartmentDeliveryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter, which DepartmentDeliveries to fetch.
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartmentDeliveries to fetch.
     */
    orderBy?: DepartmentDeliveryOrderByWithRelationInput | DepartmentDeliveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepartmentDeliveries.
     */
    cursor?: DepartmentDeliveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartmentDeliveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartmentDeliveries.
     */
    skip?: number
    distinct?: DepartmentDeliveryScalarFieldEnum | DepartmentDeliveryScalarFieldEnum[]
  }

  /**
   * DepartmentDelivery create
   */
  export type DepartmentDeliveryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * The data needed to create a DepartmentDelivery.
     */
    data: XOR<DepartmentDeliveryCreateInput, DepartmentDeliveryUncheckedCreateInput>
  }

  /**
   * DepartmentDelivery createMany
   */
  export type DepartmentDeliveryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepartmentDeliveries.
     */
    data: DepartmentDeliveryCreateManyInput | DepartmentDeliveryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentDelivery createManyAndReturn
   */
  export type DepartmentDeliveryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * The data used to create many DepartmentDeliveries.
     */
    data: DepartmentDeliveryCreateManyInput | DepartmentDeliveryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartmentDelivery update
   */
  export type DepartmentDeliveryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * The data needed to update a DepartmentDelivery.
     */
    data: XOR<DepartmentDeliveryUpdateInput, DepartmentDeliveryUncheckedUpdateInput>
    /**
     * Choose, which DepartmentDelivery to update.
     */
    where: DepartmentDeliveryWhereUniqueInput
  }

  /**
   * DepartmentDelivery updateMany
   */
  export type DepartmentDeliveryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepartmentDeliveries.
     */
    data: XOR<DepartmentDeliveryUpdateManyMutationInput, DepartmentDeliveryUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentDeliveries to update
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * Limit how many DepartmentDeliveries to update.
     */
    limit?: number
  }

  /**
   * DepartmentDelivery updateManyAndReturn
   */
  export type DepartmentDeliveryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * The data used to update DepartmentDeliveries.
     */
    data: XOR<DepartmentDeliveryUpdateManyMutationInput, DepartmentDeliveryUncheckedUpdateManyInput>
    /**
     * Filter which DepartmentDeliveries to update
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * Limit how many DepartmentDeliveries to update.
     */
    limit?: number
  }

  /**
   * DepartmentDelivery upsert
   */
  export type DepartmentDeliveryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * The filter to search for the DepartmentDelivery to update in case it exists.
     */
    where: DepartmentDeliveryWhereUniqueInput
    /**
     * In case the DepartmentDelivery found by the `where` argument doesn't exist, create a new DepartmentDelivery with this data.
     */
    create: XOR<DepartmentDeliveryCreateInput, DepartmentDeliveryUncheckedCreateInput>
    /**
     * In case the DepartmentDelivery was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartmentDeliveryUpdateInput, DepartmentDeliveryUncheckedUpdateInput>
  }

  /**
   * DepartmentDelivery delete
   */
  export type DepartmentDeliveryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
    /**
     * Filter which DepartmentDelivery to delete.
     */
    where: DepartmentDeliveryWhereUniqueInput
  }

  /**
   * DepartmentDelivery deleteMany
   */
  export type DepartmentDeliveryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartmentDeliveries to delete
     */
    where?: DepartmentDeliveryWhereInput
    /**
     * Limit how many DepartmentDeliveries to delete.
     */
    limit?: number
  }

  /**
   * DepartmentDelivery without action
   */
  export type DepartmentDeliveryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentDelivery
     */
    select?: DepartmentDeliverySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartmentDelivery
     */
    omit?: DepartmentDeliveryOmit<ExtArgs> | null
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


  export const CandidateContactScalarFieldEnum: {
    applicantId: 'applicantId',
    phone: 'phone',
    whatsappOptIn: 'whatsappOptIn',
    updatedAt: 'updatedAt'
  };

  export type CandidateContactScalarFieldEnum = (typeof CandidateContactScalarFieldEnum)[keyof typeof CandidateContactScalarFieldEnum]


  export const NotificationIntentScalarFieldEnum: {
    id: 'id',
    applicantId: 'applicantId',
    sourceEventId: 'sourceEventId',
    notificationType: 'notificationType',
    priority: 'priority',
    payloadJson: 'payloadJson',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type NotificationIntentScalarFieldEnum = (typeof NotificationIntentScalarFieldEnum)[keyof typeof NotificationIntentScalarFieldEnum]


  export const ChannelDispatchScalarFieldEnum: {
    id: 'id',
    intentId: 'intentId',
    channel: 'channel',
    idempotencyKey: 'idempotencyKey',
    providerMsgId: 'providerMsgId',
    status: 'status',
    attemptCount: 'attemptCount',
    sentAt: 'sentAt',
    receiptDeadlineAt: 'receiptDeadlineAt',
    deliveredAt: 'deliveredAt',
    updatedAt: 'updatedAt'
  };

  export type ChannelDispatchScalarFieldEnum = (typeof ChannelDispatchScalarFieldEnum)[keyof typeof ChannelDispatchScalarFieldEnum]


  export const DepartmentEndpointScalarFieldEnum: {
    departmentId: 'departmentId',
    webhookUrl: 'webhookUrl',
    hmacSecretEnv: 'hmacSecretEnv'
  };

  export type DepartmentEndpointScalarFieldEnum = (typeof DepartmentEndpointScalarFieldEnum)[keyof typeof DepartmentEndpointScalarFieldEnum]


  export const DepartmentDeliveryScalarFieldEnum: {
    id: 'id',
    departmentId: 'departmentId',
    sourceEventId: 'sourceEventId',
    revisionNumber: 'revisionNumber',
    idempotencyKey: 'idempotencyKey',
    payloadJson: 'payloadJson',
    status: 'status',
    attemptCount: 'attemptCount',
    nextRetryAt: 'nextRetryAt',
    lastError: 'lastError',
    deliveredAt: 'deliveredAt',
    createdAt: 'createdAt'
  };

  export type DepartmentDeliveryScalarFieldEnum = (typeof DepartmentDeliveryScalarFieldEnum)[keyof typeof DepartmentDeliveryScalarFieldEnum]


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
   * Reference to a field of type 'NotificationIntentStatus'
   */
  export type EnumNotificationIntentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationIntentStatus'>
    


  /**
   * Reference to a field of type 'NotificationIntentStatus[]'
   */
  export type ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationIntentStatus[]'>
    


  /**
   * Reference to a field of type 'NotificationChannel'
   */
  export type EnumNotificationChannelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationChannel'>
    


  /**
   * Reference to a field of type 'NotificationChannel[]'
   */
  export type ListEnumNotificationChannelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationChannel[]'>
    


  /**
   * Reference to a field of type 'DispatchStatus'
   */
  export type EnumDispatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DispatchStatus'>
    


  /**
   * Reference to a field of type 'DispatchStatus[]'
   */
  export type ListEnumDispatchStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DispatchStatus[]'>
    


  /**
   * Reference to a field of type 'DeptDeliveryStatus'
   */
  export type EnumDeptDeliveryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DeptDeliveryStatus'>
    


  /**
   * Reference to a field of type 'DeptDeliveryStatus[]'
   */
  export type ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DeptDeliveryStatus[]'>
    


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


  export type CandidateContactWhereInput = {
    AND?: CandidateContactWhereInput | CandidateContactWhereInput[]
    OR?: CandidateContactWhereInput[]
    NOT?: CandidateContactWhereInput | CandidateContactWhereInput[]
    applicantId?: UuidFilter<"CandidateContact"> | string
    phone?: StringFilter<"CandidateContact"> | string
    whatsappOptIn?: BoolFilter<"CandidateContact"> | boolean
    updatedAt?: DateTimeFilter<"CandidateContact"> | Date | string
  }

  export type CandidateContactOrderByWithRelationInput = {
    applicantId?: SortOrder
    phone?: SortOrder
    whatsappOptIn?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateContactWhereUniqueInput = Prisma.AtLeast<{
    applicantId?: string
    AND?: CandidateContactWhereInput | CandidateContactWhereInput[]
    OR?: CandidateContactWhereInput[]
    NOT?: CandidateContactWhereInput | CandidateContactWhereInput[]
    phone?: StringFilter<"CandidateContact"> | string
    whatsappOptIn?: BoolFilter<"CandidateContact"> | boolean
    updatedAt?: DateTimeFilter<"CandidateContact"> | Date | string
  }, "applicantId">

  export type CandidateContactOrderByWithAggregationInput = {
    applicantId?: SortOrder
    phone?: SortOrder
    whatsappOptIn?: SortOrder
    updatedAt?: SortOrder
    _count?: CandidateContactCountOrderByAggregateInput
    _max?: CandidateContactMaxOrderByAggregateInput
    _min?: CandidateContactMinOrderByAggregateInput
  }

  export type CandidateContactScalarWhereWithAggregatesInput = {
    AND?: CandidateContactScalarWhereWithAggregatesInput | CandidateContactScalarWhereWithAggregatesInput[]
    OR?: CandidateContactScalarWhereWithAggregatesInput[]
    NOT?: CandidateContactScalarWhereWithAggregatesInput | CandidateContactScalarWhereWithAggregatesInput[]
    applicantId?: UuidWithAggregatesFilter<"CandidateContact"> | string
    phone?: StringWithAggregatesFilter<"CandidateContact"> | string
    whatsappOptIn?: BoolWithAggregatesFilter<"CandidateContact"> | boolean
    updatedAt?: DateTimeWithAggregatesFilter<"CandidateContact"> | Date | string
  }

  export type NotificationIntentWhereInput = {
    AND?: NotificationIntentWhereInput | NotificationIntentWhereInput[]
    OR?: NotificationIntentWhereInput[]
    NOT?: NotificationIntentWhereInput | NotificationIntentWhereInput[]
    id?: UuidFilter<"NotificationIntent"> | string
    applicantId?: UuidFilter<"NotificationIntent"> | string
    sourceEventId?: UuidFilter<"NotificationIntent"> | string
    notificationType?: StringFilter<"NotificationIntent"> | string
    priority?: IntFilter<"NotificationIntent"> | number
    payloadJson?: JsonFilter<"NotificationIntent">
    status?: EnumNotificationIntentStatusFilter<"NotificationIntent"> | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFilter<"NotificationIntent"> | Date | string
    dispatches?: ChannelDispatchListRelationFilter
  }

  export type NotificationIntentOrderByWithRelationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    sourceEventId?: SortOrder
    notificationType?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    dispatches?: ChannelDispatchOrderByRelationAggregateInput
  }

  export type NotificationIntentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicantId_sourceEventId?: NotificationIntentApplicantIdSourceEventIdCompoundUniqueInput
    AND?: NotificationIntentWhereInput | NotificationIntentWhereInput[]
    OR?: NotificationIntentWhereInput[]
    NOT?: NotificationIntentWhereInput | NotificationIntentWhereInput[]
    applicantId?: UuidFilter<"NotificationIntent"> | string
    sourceEventId?: UuidFilter<"NotificationIntent"> | string
    notificationType?: StringFilter<"NotificationIntent"> | string
    priority?: IntFilter<"NotificationIntent"> | number
    payloadJson?: JsonFilter<"NotificationIntent">
    status?: EnumNotificationIntentStatusFilter<"NotificationIntent"> | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFilter<"NotificationIntent"> | Date | string
    dispatches?: ChannelDispatchListRelationFilter
  }, "id" | "applicantId_sourceEventId">

  export type NotificationIntentOrderByWithAggregationInput = {
    id?: SortOrder
    applicantId?: SortOrder
    sourceEventId?: SortOrder
    notificationType?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: NotificationIntentCountOrderByAggregateInput
    _avg?: NotificationIntentAvgOrderByAggregateInput
    _max?: NotificationIntentMaxOrderByAggregateInput
    _min?: NotificationIntentMinOrderByAggregateInput
    _sum?: NotificationIntentSumOrderByAggregateInput
  }

  export type NotificationIntentScalarWhereWithAggregatesInput = {
    AND?: NotificationIntentScalarWhereWithAggregatesInput | NotificationIntentScalarWhereWithAggregatesInput[]
    OR?: NotificationIntentScalarWhereWithAggregatesInput[]
    NOT?: NotificationIntentScalarWhereWithAggregatesInput | NotificationIntentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"NotificationIntent"> | string
    applicantId?: UuidWithAggregatesFilter<"NotificationIntent"> | string
    sourceEventId?: UuidWithAggregatesFilter<"NotificationIntent"> | string
    notificationType?: StringWithAggregatesFilter<"NotificationIntent"> | string
    priority?: IntWithAggregatesFilter<"NotificationIntent"> | number
    payloadJson?: JsonWithAggregatesFilter<"NotificationIntent">
    status?: EnumNotificationIntentStatusWithAggregatesFilter<"NotificationIntent"> | $Enums.NotificationIntentStatus
    createdAt?: DateTimeWithAggregatesFilter<"NotificationIntent"> | Date | string
  }

  export type ChannelDispatchWhereInput = {
    AND?: ChannelDispatchWhereInput | ChannelDispatchWhereInput[]
    OR?: ChannelDispatchWhereInput[]
    NOT?: ChannelDispatchWhereInput | ChannelDispatchWhereInput[]
    id?: UuidFilter<"ChannelDispatch"> | string
    intentId?: UuidFilter<"ChannelDispatch"> | string
    channel?: EnumNotificationChannelFilter<"ChannelDispatch"> | $Enums.NotificationChannel
    idempotencyKey?: StringFilter<"ChannelDispatch"> | string
    providerMsgId?: StringNullableFilter<"ChannelDispatch"> | string | null
    status?: EnumDispatchStatusFilter<"ChannelDispatch"> | $Enums.DispatchStatus
    attemptCount?: IntFilter<"ChannelDispatch"> | number
    sentAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    receiptDeadlineAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    updatedAt?: DateTimeFilter<"ChannelDispatch"> | Date | string
    intent?: XOR<NotificationIntentScalarRelationFilter, NotificationIntentWhereInput>
  }

  export type ChannelDispatchOrderByWithRelationInput = {
    id?: SortOrder
    intentId?: SortOrder
    channel?: SortOrder
    idempotencyKey?: SortOrder
    providerMsgId?: SortOrderInput | SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    receiptDeadlineAt?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    intent?: NotificationIntentOrderByWithRelationInput
  }

  export type ChannelDispatchWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    idempotencyKey?: string
    intentId_channel?: ChannelDispatchIntentIdChannelCompoundUniqueInput
    AND?: ChannelDispatchWhereInput | ChannelDispatchWhereInput[]
    OR?: ChannelDispatchWhereInput[]
    NOT?: ChannelDispatchWhereInput | ChannelDispatchWhereInput[]
    intentId?: UuidFilter<"ChannelDispatch"> | string
    channel?: EnumNotificationChannelFilter<"ChannelDispatch"> | $Enums.NotificationChannel
    providerMsgId?: StringNullableFilter<"ChannelDispatch"> | string | null
    status?: EnumDispatchStatusFilter<"ChannelDispatch"> | $Enums.DispatchStatus
    attemptCount?: IntFilter<"ChannelDispatch"> | number
    sentAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    receiptDeadlineAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    updatedAt?: DateTimeFilter<"ChannelDispatch"> | Date | string
    intent?: XOR<NotificationIntentScalarRelationFilter, NotificationIntentWhereInput>
  }, "id" | "idempotencyKey" | "intentId_channel">

  export type ChannelDispatchOrderByWithAggregationInput = {
    id?: SortOrder
    intentId?: SortOrder
    channel?: SortOrder
    idempotencyKey?: SortOrder
    providerMsgId?: SortOrderInput | SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    receiptDeadlineAt?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: ChannelDispatchCountOrderByAggregateInput
    _avg?: ChannelDispatchAvgOrderByAggregateInput
    _max?: ChannelDispatchMaxOrderByAggregateInput
    _min?: ChannelDispatchMinOrderByAggregateInput
    _sum?: ChannelDispatchSumOrderByAggregateInput
  }

  export type ChannelDispatchScalarWhereWithAggregatesInput = {
    AND?: ChannelDispatchScalarWhereWithAggregatesInput | ChannelDispatchScalarWhereWithAggregatesInput[]
    OR?: ChannelDispatchScalarWhereWithAggregatesInput[]
    NOT?: ChannelDispatchScalarWhereWithAggregatesInput | ChannelDispatchScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ChannelDispatch"> | string
    intentId?: UuidWithAggregatesFilter<"ChannelDispatch"> | string
    channel?: EnumNotificationChannelWithAggregatesFilter<"ChannelDispatch"> | $Enums.NotificationChannel
    idempotencyKey?: StringWithAggregatesFilter<"ChannelDispatch"> | string
    providerMsgId?: StringNullableWithAggregatesFilter<"ChannelDispatch"> | string | null
    status?: EnumDispatchStatusWithAggregatesFilter<"ChannelDispatch"> | $Enums.DispatchStatus
    attemptCount?: IntWithAggregatesFilter<"ChannelDispatch"> | number
    sentAt?: DateTimeNullableWithAggregatesFilter<"ChannelDispatch"> | Date | string | null
    receiptDeadlineAt?: DateTimeNullableWithAggregatesFilter<"ChannelDispatch"> | Date | string | null
    deliveredAt?: DateTimeNullableWithAggregatesFilter<"ChannelDispatch"> | Date | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"ChannelDispatch"> | Date | string
  }

  export type DepartmentEndpointWhereInput = {
    AND?: DepartmentEndpointWhereInput | DepartmentEndpointWhereInput[]
    OR?: DepartmentEndpointWhereInput[]
    NOT?: DepartmentEndpointWhereInput | DepartmentEndpointWhereInput[]
    departmentId?: StringFilter<"DepartmentEndpoint"> | string
    webhookUrl?: StringFilter<"DepartmentEndpoint"> | string
    hmacSecretEnv?: StringFilter<"DepartmentEndpoint"> | string
  }

  export type DepartmentEndpointOrderByWithRelationInput = {
    departmentId?: SortOrder
    webhookUrl?: SortOrder
    hmacSecretEnv?: SortOrder
  }

  export type DepartmentEndpointWhereUniqueInput = Prisma.AtLeast<{
    departmentId?: string
    AND?: DepartmentEndpointWhereInput | DepartmentEndpointWhereInput[]
    OR?: DepartmentEndpointWhereInput[]
    NOT?: DepartmentEndpointWhereInput | DepartmentEndpointWhereInput[]
    webhookUrl?: StringFilter<"DepartmentEndpoint"> | string
    hmacSecretEnv?: StringFilter<"DepartmentEndpoint"> | string
  }, "departmentId">

  export type DepartmentEndpointOrderByWithAggregationInput = {
    departmentId?: SortOrder
    webhookUrl?: SortOrder
    hmacSecretEnv?: SortOrder
    _count?: DepartmentEndpointCountOrderByAggregateInput
    _max?: DepartmentEndpointMaxOrderByAggregateInput
    _min?: DepartmentEndpointMinOrderByAggregateInput
  }

  export type DepartmentEndpointScalarWhereWithAggregatesInput = {
    AND?: DepartmentEndpointScalarWhereWithAggregatesInput | DepartmentEndpointScalarWhereWithAggregatesInput[]
    OR?: DepartmentEndpointScalarWhereWithAggregatesInput[]
    NOT?: DepartmentEndpointScalarWhereWithAggregatesInput | DepartmentEndpointScalarWhereWithAggregatesInput[]
    departmentId?: StringWithAggregatesFilter<"DepartmentEndpoint"> | string
    webhookUrl?: StringWithAggregatesFilter<"DepartmentEndpoint"> | string
    hmacSecretEnv?: StringWithAggregatesFilter<"DepartmentEndpoint"> | string
  }

  export type DepartmentDeliveryWhereInput = {
    AND?: DepartmentDeliveryWhereInput | DepartmentDeliveryWhereInput[]
    OR?: DepartmentDeliveryWhereInput[]
    NOT?: DepartmentDeliveryWhereInput | DepartmentDeliveryWhereInput[]
    id?: UuidFilter<"DepartmentDelivery"> | string
    departmentId?: StringFilter<"DepartmentDelivery"> | string
    sourceEventId?: UuidFilter<"DepartmentDelivery"> | string
    revisionNumber?: IntFilter<"DepartmentDelivery"> | number
    idempotencyKey?: StringFilter<"DepartmentDelivery"> | string
    payloadJson?: JsonFilter<"DepartmentDelivery">
    status?: EnumDeptDeliveryStatusFilter<"DepartmentDelivery"> | $Enums.DeptDeliveryStatus
    attemptCount?: IntFilter<"DepartmentDelivery"> | number
    nextRetryAt?: DateTimeNullableFilter<"DepartmentDelivery"> | Date | string | null
    lastError?: StringNullableFilter<"DepartmentDelivery"> | string | null
    deliveredAt?: DateTimeNullableFilter<"DepartmentDelivery"> | Date | string | null
    createdAt?: DateTimeFilter<"DepartmentDelivery"> | Date | string
  }

  export type DepartmentDeliveryOrderByWithRelationInput = {
    id?: SortOrder
    departmentId?: SortOrder
    sourceEventId?: SortOrder
    revisionNumber?: SortOrder
    idempotencyKey?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type DepartmentDeliveryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    idempotencyKey?: string
    AND?: DepartmentDeliveryWhereInput | DepartmentDeliveryWhereInput[]
    OR?: DepartmentDeliveryWhereInput[]
    NOT?: DepartmentDeliveryWhereInput | DepartmentDeliveryWhereInput[]
    departmentId?: StringFilter<"DepartmentDelivery"> | string
    sourceEventId?: UuidFilter<"DepartmentDelivery"> | string
    revisionNumber?: IntFilter<"DepartmentDelivery"> | number
    payloadJson?: JsonFilter<"DepartmentDelivery">
    status?: EnumDeptDeliveryStatusFilter<"DepartmentDelivery"> | $Enums.DeptDeliveryStatus
    attemptCount?: IntFilter<"DepartmentDelivery"> | number
    nextRetryAt?: DateTimeNullableFilter<"DepartmentDelivery"> | Date | string | null
    lastError?: StringNullableFilter<"DepartmentDelivery"> | string | null
    deliveredAt?: DateTimeNullableFilter<"DepartmentDelivery"> | Date | string | null
    createdAt?: DateTimeFilter<"DepartmentDelivery"> | Date | string
  }, "id" | "idempotencyKey">

  export type DepartmentDeliveryOrderByWithAggregationInput = {
    id?: SortOrder
    departmentId?: SortOrder
    sourceEventId?: SortOrder
    revisionNumber?: SortOrder
    idempotencyKey?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: DepartmentDeliveryCountOrderByAggregateInput
    _avg?: DepartmentDeliveryAvgOrderByAggregateInput
    _max?: DepartmentDeliveryMaxOrderByAggregateInput
    _min?: DepartmentDeliveryMinOrderByAggregateInput
    _sum?: DepartmentDeliverySumOrderByAggregateInput
  }

  export type DepartmentDeliveryScalarWhereWithAggregatesInput = {
    AND?: DepartmentDeliveryScalarWhereWithAggregatesInput | DepartmentDeliveryScalarWhereWithAggregatesInput[]
    OR?: DepartmentDeliveryScalarWhereWithAggregatesInput[]
    NOT?: DepartmentDeliveryScalarWhereWithAggregatesInput | DepartmentDeliveryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"DepartmentDelivery"> | string
    departmentId?: StringWithAggregatesFilter<"DepartmentDelivery"> | string
    sourceEventId?: UuidWithAggregatesFilter<"DepartmentDelivery"> | string
    revisionNumber?: IntWithAggregatesFilter<"DepartmentDelivery"> | number
    idempotencyKey?: StringWithAggregatesFilter<"DepartmentDelivery"> | string
    payloadJson?: JsonWithAggregatesFilter<"DepartmentDelivery">
    status?: EnumDeptDeliveryStatusWithAggregatesFilter<"DepartmentDelivery"> | $Enums.DeptDeliveryStatus
    attemptCount?: IntWithAggregatesFilter<"DepartmentDelivery"> | number
    nextRetryAt?: DateTimeNullableWithAggregatesFilter<"DepartmentDelivery"> | Date | string | null
    lastError?: StringNullableWithAggregatesFilter<"DepartmentDelivery"> | string | null
    deliveredAt?: DateTimeNullableWithAggregatesFilter<"DepartmentDelivery"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DepartmentDelivery"> | Date | string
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

  export type CandidateContactCreateInput = {
    applicantId: string
    phone: string
    whatsappOptIn?: boolean
    updatedAt?: Date | string
  }

  export type CandidateContactUncheckedCreateInput = {
    applicantId: string
    phone: string
    whatsappOptIn?: boolean
    updatedAt?: Date | string
  }

  export type CandidateContactUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    whatsappOptIn?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateContactUncheckedUpdateInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    whatsappOptIn?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateContactCreateManyInput = {
    applicantId: string
    phone: string
    whatsappOptIn?: boolean
    updatedAt?: Date | string
  }

  export type CandidateContactUpdateManyMutationInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    whatsappOptIn?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateContactUncheckedUpdateManyInput = {
    applicantId?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    whatsappOptIn?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationIntentCreateInput = {
    id?: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.NotificationIntentStatus
    createdAt?: Date | string
    dispatches?: ChannelDispatchCreateNestedManyWithoutIntentInput
  }

  export type NotificationIntentUncheckedCreateInput = {
    id?: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.NotificationIntentStatus
    createdAt?: Date | string
    dispatches?: ChannelDispatchUncheckedCreateNestedManyWithoutIntentInput
  }

  export type NotificationIntentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dispatches?: ChannelDispatchUpdateManyWithoutIntentNestedInput
  }

  export type NotificationIntentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dispatches?: ChannelDispatchUncheckedUpdateManyWithoutIntentNestedInput
  }

  export type NotificationIntentCreateManyInput = {
    id?: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.NotificationIntentStatus
    createdAt?: Date | string
  }

  export type NotificationIntentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationIntentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchCreateInput = {
    id?: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
    intent: NotificationIntentCreateNestedOneWithoutDispatchesInput
  }

  export type ChannelDispatchUncheckedCreateInput = {
    id?: string
    intentId: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type ChannelDispatchUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    intent?: NotificationIntentUpdateOneRequiredWithoutDispatchesNestedInput
  }

  export type ChannelDispatchUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    intentId?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchCreateManyInput = {
    id?: string
    intentId: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type ChannelDispatchUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    intentId?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentEndpointCreateInput = {
    departmentId: string
    webhookUrl: string
    hmacSecretEnv: string
  }

  export type DepartmentEndpointUncheckedCreateInput = {
    departmentId: string
    webhookUrl: string
    hmacSecretEnv: string
  }

  export type DepartmentEndpointUpdateInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    webhookUrl?: StringFieldUpdateOperationsInput | string
    hmacSecretEnv?: StringFieldUpdateOperationsInput | string
  }

  export type DepartmentEndpointUncheckedUpdateInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    webhookUrl?: StringFieldUpdateOperationsInput | string
    hmacSecretEnv?: StringFieldUpdateOperationsInput | string
  }

  export type DepartmentEndpointCreateManyInput = {
    departmentId: string
    webhookUrl: string
    hmacSecretEnv: string
  }

  export type DepartmentEndpointUpdateManyMutationInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    webhookUrl?: StringFieldUpdateOperationsInput | string
    hmacSecretEnv?: StringFieldUpdateOperationsInput | string
  }

  export type DepartmentEndpointUncheckedUpdateManyInput = {
    departmentId?: StringFieldUpdateOperationsInput | string
    webhookUrl?: StringFieldUpdateOperationsInput | string
    hmacSecretEnv?: StringFieldUpdateOperationsInput | string
  }

  export type DepartmentDeliveryCreateInput = {
    id?: string
    departmentId: string
    sourceEventId: string
    revisionNumber: number
    idempotencyKey: string
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.DeptDeliveryStatus
    attemptCount?: number
    nextRetryAt?: Date | string | null
    lastError?: string | null
    deliveredAt?: Date | string | null
    createdAt?: Date | string
  }

  export type DepartmentDeliveryUncheckedCreateInput = {
    id?: string
    departmentId: string
    sourceEventId: string
    revisionNumber: number
    idempotencyKey: string
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.DeptDeliveryStatus
    attemptCount?: number
    nextRetryAt?: Date | string | null
    lastError?: string | null
    deliveredAt?: Date | string | null
    createdAt?: Date | string
  }

  export type DepartmentDeliveryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    departmentId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    revisionNumber?: IntFieldUpdateOperationsInput | number
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumDeptDeliveryStatusFieldUpdateOperationsInput | $Enums.DeptDeliveryStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentDeliveryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    departmentId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    revisionNumber?: IntFieldUpdateOperationsInput | number
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumDeptDeliveryStatusFieldUpdateOperationsInput | $Enums.DeptDeliveryStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentDeliveryCreateManyInput = {
    id?: string
    departmentId: string
    sourceEventId: string
    revisionNumber: number
    idempotencyKey: string
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.DeptDeliveryStatus
    attemptCount?: number
    nextRetryAt?: Date | string | null
    lastError?: string | null
    deliveredAt?: Date | string | null
    createdAt?: Date | string
  }

  export type DepartmentDeliveryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    departmentId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    revisionNumber?: IntFieldUpdateOperationsInput | number
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumDeptDeliveryStatusFieldUpdateOperationsInput | $Enums.DeptDeliveryStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentDeliveryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    departmentId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    revisionNumber?: IntFieldUpdateOperationsInput | number
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumDeptDeliveryStatusFieldUpdateOperationsInput | $Enums.DeptDeliveryStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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

  export type CandidateContactCountOrderByAggregateInput = {
    applicantId?: SortOrder
    phone?: SortOrder
    whatsappOptIn?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateContactMaxOrderByAggregateInput = {
    applicantId?: SortOrder
    phone?: SortOrder
    whatsappOptIn?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateContactMinOrderByAggregateInput = {
    applicantId?: SortOrder
    phone?: SortOrder
    whatsappOptIn?: SortOrder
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

  export type EnumNotificationIntentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationIntentStatus | EnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationIntentStatusFilter<$PrismaModel> | $Enums.NotificationIntentStatus
  }

  export type ChannelDispatchListRelationFilter = {
    every?: ChannelDispatchWhereInput
    some?: ChannelDispatchWhereInput
    none?: ChannelDispatchWhereInput
  }

  export type ChannelDispatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NotificationIntentApplicantIdSourceEventIdCompoundUniqueInput = {
    applicantId: string
    sourceEventId: string
  }

  export type NotificationIntentCountOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    sourceEventId?: SortOrder
    notificationType?: SortOrder
    priority?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type NotificationIntentAvgOrderByAggregateInput = {
    priority?: SortOrder
  }

  export type NotificationIntentMaxOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    sourceEventId?: SortOrder
    notificationType?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type NotificationIntentMinOrderByAggregateInput = {
    id?: SortOrder
    applicantId?: SortOrder
    sourceEventId?: SortOrder
    notificationType?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type NotificationIntentSumOrderByAggregateInput = {
    priority?: SortOrder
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

  export type EnumNotificationIntentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationIntentStatus | EnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationIntentStatusWithAggregatesFilter<$PrismaModel> | $Enums.NotificationIntentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationIntentStatusFilter<$PrismaModel>
    _max?: NestedEnumNotificationIntentStatusFilter<$PrismaModel>
  }

  export type EnumNotificationChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | EnumNotificationChannelFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationChannelFilter<$PrismaModel> | $Enums.NotificationChannel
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

  export type EnumDispatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DispatchStatus | EnumDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDispatchStatusFilter<$PrismaModel> | $Enums.DispatchStatus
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

  export type NotificationIntentScalarRelationFilter = {
    is?: NotificationIntentWhereInput
    isNot?: NotificationIntentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ChannelDispatchIntentIdChannelCompoundUniqueInput = {
    intentId: string
    channel: $Enums.NotificationChannel
  }

  export type ChannelDispatchCountOrderByAggregateInput = {
    id?: SortOrder
    intentId?: SortOrder
    channel?: SortOrder
    idempotencyKey?: SortOrder
    providerMsgId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    sentAt?: SortOrder
    receiptDeadlineAt?: SortOrder
    deliveredAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ChannelDispatchAvgOrderByAggregateInput = {
    attemptCount?: SortOrder
  }

  export type ChannelDispatchMaxOrderByAggregateInput = {
    id?: SortOrder
    intentId?: SortOrder
    channel?: SortOrder
    idempotencyKey?: SortOrder
    providerMsgId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    sentAt?: SortOrder
    receiptDeadlineAt?: SortOrder
    deliveredAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ChannelDispatchMinOrderByAggregateInput = {
    id?: SortOrder
    intentId?: SortOrder
    channel?: SortOrder
    idempotencyKey?: SortOrder
    providerMsgId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    sentAt?: SortOrder
    receiptDeadlineAt?: SortOrder
    deliveredAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ChannelDispatchSumOrderByAggregateInput = {
    attemptCount?: SortOrder
  }

  export type EnumNotificationChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | EnumNotificationChannelFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel> | $Enums.NotificationChannel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationChannelFilter<$PrismaModel>
    _max?: NestedEnumNotificationChannelFilter<$PrismaModel>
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

  export type EnumDispatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DispatchStatus | EnumDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDispatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.DispatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDispatchStatusFilter<$PrismaModel>
    _max?: NestedEnumDispatchStatusFilter<$PrismaModel>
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

  export type DepartmentEndpointCountOrderByAggregateInput = {
    departmentId?: SortOrder
    webhookUrl?: SortOrder
    hmacSecretEnv?: SortOrder
  }

  export type DepartmentEndpointMaxOrderByAggregateInput = {
    departmentId?: SortOrder
    webhookUrl?: SortOrder
    hmacSecretEnv?: SortOrder
  }

  export type DepartmentEndpointMinOrderByAggregateInput = {
    departmentId?: SortOrder
    webhookUrl?: SortOrder
    hmacSecretEnv?: SortOrder
  }

  export type EnumDeptDeliveryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DeptDeliveryStatus | EnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel> | $Enums.DeptDeliveryStatus
  }

  export type DepartmentDeliveryCountOrderByAggregateInput = {
    id?: SortOrder
    departmentId?: SortOrder
    sourceEventId?: SortOrder
    revisionNumber?: SortOrder
    idempotencyKey?: SortOrder
    payloadJson?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    nextRetryAt?: SortOrder
    lastError?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
  }

  export type DepartmentDeliveryAvgOrderByAggregateInput = {
    revisionNumber?: SortOrder
    attemptCount?: SortOrder
  }

  export type DepartmentDeliveryMaxOrderByAggregateInput = {
    id?: SortOrder
    departmentId?: SortOrder
    sourceEventId?: SortOrder
    revisionNumber?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    nextRetryAt?: SortOrder
    lastError?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
  }

  export type DepartmentDeliveryMinOrderByAggregateInput = {
    id?: SortOrder
    departmentId?: SortOrder
    sourceEventId?: SortOrder
    revisionNumber?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    nextRetryAt?: SortOrder
    lastError?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
  }

  export type DepartmentDeliverySumOrderByAggregateInput = {
    revisionNumber?: SortOrder
    attemptCount?: SortOrder
  }

  export type EnumDeptDeliveryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DeptDeliveryStatus | EnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDeptDeliveryStatusWithAggregatesFilter<$PrismaModel> | $Enums.DeptDeliveryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel>
    _max?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel>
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

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ChannelDispatchCreateNestedManyWithoutIntentInput = {
    create?: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput> | ChannelDispatchCreateWithoutIntentInput[] | ChannelDispatchUncheckedCreateWithoutIntentInput[]
    connectOrCreate?: ChannelDispatchCreateOrConnectWithoutIntentInput | ChannelDispatchCreateOrConnectWithoutIntentInput[]
    createMany?: ChannelDispatchCreateManyIntentInputEnvelope
    connect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
  }

  export type ChannelDispatchUncheckedCreateNestedManyWithoutIntentInput = {
    create?: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput> | ChannelDispatchCreateWithoutIntentInput[] | ChannelDispatchUncheckedCreateWithoutIntentInput[]
    connectOrCreate?: ChannelDispatchCreateOrConnectWithoutIntentInput | ChannelDispatchCreateOrConnectWithoutIntentInput[]
    createMany?: ChannelDispatchCreateManyIntentInputEnvelope
    connect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumNotificationIntentStatusFieldUpdateOperationsInput = {
    set?: $Enums.NotificationIntentStatus
  }

  export type ChannelDispatchUpdateManyWithoutIntentNestedInput = {
    create?: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput> | ChannelDispatchCreateWithoutIntentInput[] | ChannelDispatchUncheckedCreateWithoutIntentInput[]
    connectOrCreate?: ChannelDispatchCreateOrConnectWithoutIntentInput | ChannelDispatchCreateOrConnectWithoutIntentInput[]
    upsert?: ChannelDispatchUpsertWithWhereUniqueWithoutIntentInput | ChannelDispatchUpsertWithWhereUniqueWithoutIntentInput[]
    createMany?: ChannelDispatchCreateManyIntentInputEnvelope
    set?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    disconnect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    delete?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    connect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    update?: ChannelDispatchUpdateWithWhereUniqueWithoutIntentInput | ChannelDispatchUpdateWithWhereUniqueWithoutIntentInput[]
    updateMany?: ChannelDispatchUpdateManyWithWhereWithoutIntentInput | ChannelDispatchUpdateManyWithWhereWithoutIntentInput[]
    deleteMany?: ChannelDispatchScalarWhereInput | ChannelDispatchScalarWhereInput[]
  }

  export type ChannelDispatchUncheckedUpdateManyWithoutIntentNestedInput = {
    create?: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput> | ChannelDispatchCreateWithoutIntentInput[] | ChannelDispatchUncheckedCreateWithoutIntentInput[]
    connectOrCreate?: ChannelDispatchCreateOrConnectWithoutIntentInput | ChannelDispatchCreateOrConnectWithoutIntentInput[]
    upsert?: ChannelDispatchUpsertWithWhereUniqueWithoutIntentInput | ChannelDispatchUpsertWithWhereUniqueWithoutIntentInput[]
    createMany?: ChannelDispatchCreateManyIntentInputEnvelope
    set?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    disconnect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    delete?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    connect?: ChannelDispatchWhereUniqueInput | ChannelDispatchWhereUniqueInput[]
    update?: ChannelDispatchUpdateWithWhereUniqueWithoutIntentInput | ChannelDispatchUpdateWithWhereUniqueWithoutIntentInput[]
    updateMany?: ChannelDispatchUpdateManyWithWhereWithoutIntentInput | ChannelDispatchUpdateManyWithWhereWithoutIntentInput[]
    deleteMany?: ChannelDispatchScalarWhereInput | ChannelDispatchScalarWhereInput[]
  }

  export type NotificationIntentCreateNestedOneWithoutDispatchesInput = {
    create?: XOR<NotificationIntentCreateWithoutDispatchesInput, NotificationIntentUncheckedCreateWithoutDispatchesInput>
    connectOrCreate?: NotificationIntentCreateOrConnectWithoutDispatchesInput
    connect?: NotificationIntentWhereUniqueInput
  }

  export type EnumNotificationChannelFieldUpdateOperationsInput = {
    set?: $Enums.NotificationChannel
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumDispatchStatusFieldUpdateOperationsInput = {
    set?: $Enums.DispatchStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NotificationIntentUpdateOneRequiredWithoutDispatchesNestedInput = {
    create?: XOR<NotificationIntentCreateWithoutDispatchesInput, NotificationIntentUncheckedCreateWithoutDispatchesInput>
    connectOrCreate?: NotificationIntentCreateOrConnectWithoutDispatchesInput
    upsert?: NotificationIntentUpsertWithoutDispatchesInput
    connect?: NotificationIntentWhereUniqueInput
    update?: XOR<XOR<NotificationIntentUpdateToOneWithWhereWithoutDispatchesInput, NotificationIntentUpdateWithoutDispatchesInput>, NotificationIntentUncheckedUpdateWithoutDispatchesInput>
  }

  export type EnumDeptDeliveryStatusFieldUpdateOperationsInput = {
    set?: $Enums.DeptDeliveryStatus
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

  export type NestedEnumNotificationIntentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationIntentStatus | EnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationIntentStatusFilter<$PrismaModel> | $Enums.NotificationIntentStatus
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

  export type NestedEnumNotificationIntentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationIntentStatus | EnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationIntentStatus[] | ListEnumNotificationIntentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationIntentStatusWithAggregatesFilter<$PrismaModel> | $Enums.NotificationIntentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationIntentStatusFilter<$PrismaModel>
    _max?: NestedEnumNotificationIntentStatusFilter<$PrismaModel>
  }

  export type NestedEnumNotificationChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | EnumNotificationChannelFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationChannelFilter<$PrismaModel> | $Enums.NotificationChannel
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

  export type NestedEnumDispatchStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DispatchStatus | EnumDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDispatchStatusFilter<$PrismaModel> | $Enums.DispatchStatus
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

  export type NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | EnumNotificationChannelFieldRefInput<$PrismaModel>
    in?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    notIn?: $Enums.NotificationChannel[] | ListEnumNotificationChannelFieldRefInput<$PrismaModel>
    not?: NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel> | $Enums.NotificationChannel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNotificationChannelFilter<$PrismaModel>
    _max?: NestedEnumNotificationChannelFilter<$PrismaModel>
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

  export type NestedEnumDispatchStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DispatchStatus | EnumDispatchStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DispatchStatus[] | ListEnumDispatchStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDispatchStatusWithAggregatesFilter<$PrismaModel> | $Enums.DispatchStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDispatchStatusFilter<$PrismaModel>
    _max?: NestedEnumDispatchStatusFilter<$PrismaModel>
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

  export type NestedEnumDeptDeliveryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DeptDeliveryStatus | EnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel> | $Enums.DeptDeliveryStatus
  }

  export type NestedEnumDeptDeliveryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DeptDeliveryStatus | EnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeptDeliveryStatus[] | ListEnumDeptDeliveryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDeptDeliveryStatusWithAggregatesFilter<$PrismaModel> | $Enums.DeptDeliveryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel>
    _max?: NestedEnumDeptDeliveryStatusFilter<$PrismaModel>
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

  export type ChannelDispatchCreateWithoutIntentInput = {
    id?: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type ChannelDispatchUncheckedCreateWithoutIntentInput = {
    id?: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type ChannelDispatchCreateOrConnectWithoutIntentInput = {
    where: ChannelDispatchWhereUniqueInput
    create: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput>
  }

  export type ChannelDispatchCreateManyIntentInputEnvelope = {
    data: ChannelDispatchCreateManyIntentInput | ChannelDispatchCreateManyIntentInput[]
    skipDuplicates?: boolean
  }

  export type ChannelDispatchUpsertWithWhereUniqueWithoutIntentInput = {
    where: ChannelDispatchWhereUniqueInput
    update: XOR<ChannelDispatchUpdateWithoutIntentInput, ChannelDispatchUncheckedUpdateWithoutIntentInput>
    create: XOR<ChannelDispatchCreateWithoutIntentInput, ChannelDispatchUncheckedCreateWithoutIntentInput>
  }

  export type ChannelDispatchUpdateWithWhereUniqueWithoutIntentInput = {
    where: ChannelDispatchWhereUniqueInput
    data: XOR<ChannelDispatchUpdateWithoutIntentInput, ChannelDispatchUncheckedUpdateWithoutIntentInput>
  }

  export type ChannelDispatchUpdateManyWithWhereWithoutIntentInput = {
    where: ChannelDispatchScalarWhereInput
    data: XOR<ChannelDispatchUpdateManyMutationInput, ChannelDispatchUncheckedUpdateManyWithoutIntentInput>
  }

  export type ChannelDispatchScalarWhereInput = {
    AND?: ChannelDispatchScalarWhereInput | ChannelDispatchScalarWhereInput[]
    OR?: ChannelDispatchScalarWhereInput[]
    NOT?: ChannelDispatchScalarWhereInput | ChannelDispatchScalarWhereInput[]
    id?: UuidFilter<"ChannelDispatch"> | string
    intentId?: UuidFilter<"ChannelDispatch"> | string
    channel?: EnumNotificationChannelFilter<"ChannelDispatch"> | $Enums.NotificationChannel
    idempotencyKey?: StringFilter<"ChannelDispatch"> | string
    providerMsgId?: StringNullableFilter<"ChannelDispatch"> | string | null
    status?: EnumDispatchStatusFilter<"ChannelDispatch"> | $Enums.DispatchStatus
    attemptCount?: IntFilter<"ChannelDispatch"> | number
    sentAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    receiptDeadlineAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"ChannelDispatch"> | Date | string | null
    updatedAt?: DateTimeFilter<"ChannelDispatch"> | Date | string
  }

  export type NotificationIntentCreateWithoutDispatchesInput = {
    id?: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.NotificationIntentStatus
    createdAt?: Date | string
  }

  export type NotificationIntentUncheckedCreateWithoutDispatchesInput = {
    id?: string
    applicantId: string
    sourceEventId: string
    notificationType: string
    priority?: number
    payloadJson: JsonNullValueInput | InputJsonValue
    status?: $Enums.NotificationIntentStatus
    createdAt?: Date | string
  }

  export type NotificationIntentCreateOrConnectWithoutDispatchesInput = {
    where: NotificationIntentWhereUniqueInput
    create: XOR<NotificationIntentCreateWithoutDispatchesInput, NotificationIntentUncheckedCreateWithoutDispatchesInput>
  }

  export type NotificationIntentUpsertWithoutDispatchesInput = {
    update: XOR<NotificationIntentUpdateWithoutDispatchesInput, NotificationIntentUncheckedUpdateWithoutDispatchesInput>
    create: XOR<NotificationIntentCreateWithoutDispatchesInput, NotificationIntentUncheckedCreateWithoutDispatchesInput>
    where?: NotificationIntentWhereInput
  }

  export type NotificationIntentUpdateToOneWithWhereWithoutDispatchesInput = {
    where?: NotificationIntentWhereInput
    data: XOR<NotificationIntentUpdateWithoutDispatchesInput, NotificationIntentUncheckedUpdateWithoutDispatchesInput>
  }

  export type NotificationIntentUpdateWithoutDispatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationIntentUncheckedUpdateWithoutDispatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicantId?: StringFieldUpdateOperationsInput | string
    sourceEventId?: StringFieldUpdateOperationsInput | string
    notificationType?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    payloadJson?: JsonNullValueInput | InputJsonValue
    status?: EnumNotificationIntentStatusFieldUpdateOperationsInput | $Enums.NotificationIntentStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchCreateManyIntentInput = {
    id?: string
    channel: $Enums.NotificationChannel
    idempotencyKey: string
    providerMsgId?: string | null
    status?: $Enums.DispatchStatus
    attemptCount?: number
    sentAt?: Date | string | null
    receiptDeadlineAt?: Date | string | null
    deliveredAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type ChannelDispatchUpdateWithoutIntentInput = {
    id?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchUncheckedUpdateWithoutIntentInput = {
    id?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChannelDispatchUncheckedUpdateManyWithoutIntentInput = {
    id?: StringFieldUpdateOperationsInput | string
    channel?: EnumNotificationChannelFieldUpdateOperationsInput | $Enums.NotificationChannel
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    providerMsgId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumDispatchStatusFieldUpdateOperationsInput | $Enums.DispatchStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    receiptDeadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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