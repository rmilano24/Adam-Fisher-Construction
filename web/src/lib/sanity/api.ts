// Read dynamically so a missing variable in any deploy context never breaks the build.
// Project ID and dataset are public identifiers; defaults match .env.example.
import { env } from '$env/dynamic/public';

export const projectId = env.PUBLIC_SANITY_PROJECT_ID || '3w4fnh9m';
export const dataset = env.PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = env.PUBLIC_SANITY_API_VERSION || '2026-05-15';
export const studioUrl = env.PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333';
