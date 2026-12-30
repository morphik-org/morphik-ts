// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as DocumentsAPI from './documents';
import { APIPromise } from '../core/api-promise';
import { type Uploadable } from '../core/uploads';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';

export class Ingest extends APIResource {
  /**
   * Batch ingest **multiple files** (async).
   *
   * Each file is treated the same as :func:`ingest_file` but sharing the same
   * request avoids many round-trips. All heavy work is still delegated to the
   * background worker pool.
   */
  batchIngestFiles(
    body: IngestBatchIngestFilesParams,
    options?: RequestOptions,
  ): APIPromise<IngestBatchIngestFilesResponse> {
    return this._client.post(
      '/ingest/files',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Ingest a **file** asynchronously.
   *
   * The file is uploaded to object storage, a _Document_ stub is persisted with
   * `status='processing'` and a background worker picks up the heavy parsing /
   * chunking work.
   */
  ingestFile(body: IngestIngestFileParams, options?: RequestOptions): APIPromise<DocumentsAPI.Document> {
    return this._client.post('/ingest/file', multipartFormRequestOptions({ body, ...options }, this._client));
  }

  /**
   * Ingest a **text** document asynchronously (queued like /ingest/file).
   */
  ingestText(body: IngestIngestTextParams, options?: RequestOptions): APIPromise<DocumentsAPI.Document> {
    return this._client.post('/ingest/text', { body, ...options });
  }

  /**
   * Requeue ingestion jobs for documents stuck in processing or marked as failed.
   */
  requeue(body: IngestRequeueParams, options?: RequestOptions): APIPromise<IngestRequeueResponse> {
    return this._client.post('/ingest/requeue', { body, ...options });
  }
}

/**
 * Request model for ingesting text content
 */
export interface TextRequest {
  /**
   * Raw text content to store as a document.
   */
  content: string;

  /**
   * Optional end-user scope for the operation
   */
  end_user_id?: string | null;

  /**
   * Optional filename hint used when inferring MIME type or displaying the document.
   */
  filename?: string | null;

  /**
   * Optional folder scope for the operation
   */
  folder_name?: string | null;

  /**
   * User-defined metadata stored with the document (JSON-serializable).
   */
  metadata?: { [key: string]: unknown };

  /**
   * Optional per-field type hints: 'string', 'number', 'decimal', 'datetime',
   * 'date', 'boolean', 'array', 'object'. Enables typed comparisons with $eq, $gt,
   * etc. Types are inferred if omitted.
   */
  metadata_types?: { [key: string]: string } | null;

  /**
   * When provided, uses Morphik's finetuned ColPali style embeddings (recommended to
   * be True for high quality retrieval).
   */
  use_colpali?: boolean | null;

  [k: string]: unknown;
}

/**
 * Response model for batch ingestion
 */
export interface IngestBatchIngestFilesResponse {
  documents: Array<DocumentsAPI.Document>;

  errors: Array<{ [key: string]: string }>;
}

/**
 * Response payload for requeueing ingestion jobs.
 */
export interface IngestRequeueResponse {
  /**
   * Per-document outcomes
   */
  results: Array<IngestRequeueResponse.Result>;
}

export namespace IngestRequeueResponse {
  /**
   * Result information for an individual requeued ingestion job.
   */
  export interface Result {
    /**
     * Document external identifier
     */
    external_id: string;

    /**
     * Outcome status for this job
     */
    status: string;

    /**
     * Optional human-readable message describing the outcome
     */
    message?: string | null;
  }
}

export interface IngestBatchIngestFilesParams {
  files: Array<Uploadable>;

  end_user_id?: string | null;

  folder_name?: string | null;

  metadata?: string;

  metadata_types?: string;

  use_colpali?: boolean | null;
}

export interface IngestIngestFileParams {
  file: Uploadable;

  end_user_id?: string | null;

  folder_name?: string | null;

  metadata?: string;

  metadata_types?: string;

  use_colpali?: boolean | null;
}

export interface IngestIngestTextParams {
  /**
   * Raw text content to store as a document.
   */
  content: string;

  /**
   * Optional end-user scope for the operation
   */
  end_user_id?: string | null;

  /**
   * Optional filename hint used when inferring MIME type or displaying the document.
   */
  filename?: string | null;

  /**
   * Optional folder scope for the operation
   */
  folder_name?: string | null;

  /**
   * User-defined metadata stored with the document (JSON-serializable).
   */
  metadata?: { [key: string]: unknown };

  /**
   * Optional per-field type hints: 'string', 'number', 'decimal', 'datetime',
   * 'date', 'boolean', 'array', 'object'. Enables typed comparisons with $eq, $gt,
   * etc. Types are inferred if omitted.
   */
  metadata_types?: { [key: string]: string } | null;

  /**
   * When provided, uses Morphik's finetuned ColPali style embeddings (recommended to
   * be True for high quality retrieval).
   */
  use_colpali?: boolean | null;

  [k: string]: unknown;
}

export interface IngestRequeueParams {
  /**
   * When true, requeue every accessible document whose status matches `statuses`
   * (defaults to processing/failed).
   */
  include_all?: boolean;

  /**
   * Collection of jobs to requeue, each with optional ColPali override.
   */
  jobs?: Array<IngestRequeueParams.Job>;

  /**
   * Maximum number of documents to auto-select from the provided statuses when
   * include_all is true.
   */
  limit?: number | null;

  /**
   * Processing statuses to include when `include_all` is true. Defaults to
   * ['processing', 'failed'].
   */
  statuses?: Array<string> | null;
}

export namespace IngestRequeueParams {
  /**
   * Job descriptor for requeuing an ingestion task.
   */
  export interface Job {
    /**
     * External identifier of the document to requeue
     */
    external_id: string;

    /**
     * When provided, uses Morphik's finetuned ColPali style embeddings (recommended to
     * be True for high quality retrieval).
     */
    use_colpali?: boolean | null;
  }
}

export declare namespace Ingest {
  export {
    type TextRequest as TextRequest,
    type IngestBatchIngestFilesResponse as IngestBatchIngestFilesResponse,
    type IngestRequeueResponse as IngestRequeueResponse,
    type IngestBatchIngestFilesParams as IngestBatchIngestFilesParams,
    type IngestIngestFileParams as IngestIngestFileParams,
    type IngestIngestTextParams as IngestIngestTextParams,
    type IngestRequeueParams as IngestRequeueParams,
  };
}
