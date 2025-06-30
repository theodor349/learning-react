'use client'

import {DbConnection} from '@/module_bindings';
import {onConnect, onConnectError, onDisconnect} from "@/utils/spacetimedb/connectionHandlers";

let singletonConnection: DbConnection | null = null;

export const getDbConnection = (): DbConnection => {
  const isSSR = typeof window === 'undefined';
  if (isSSR) {
    throw new Error('Cannot use SpacetimeDB on the server.');
  }

  if (singletonConnection) {
    return singletonConnection;
  }

  singletonConnection = buildDbConnection()
  return singletonConnection;
};

const buildDbConnection = () => {
  console.log('[SpacetimeDB] Building connection...');
  return DbConnection.builder()
  .withUri('ws://localhost:3000')
  .withModuleName('weekly-review-ui')
  .withToken(getAuthToken())
  .onConnect(onConnect)
  .onDisconnect(onDisconnect)
  .onConnectError(onConnectError)
  .build();
}

const getAuthToken = () => {
  const token = localStorage.getItem('auth_token');
  if(token)
    return token;
   return "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IlBZOVd1SEJPcHdxcEJXejRPRF9xZyJ9.eyJnaXZlbl9uYW1lIjoiVGhlb2RvciIsImZhbWlseV9uYW1lIjoiUmlzYWdlciIsIm5pY2tuYW1lIjoidGhlb2RvcjM0OSIsIm5hbWUiOiJUaGVvZG9yIFJpc2FnZXIgKHRoZW9kb3IzNDkpIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0pwTVVZR0hqaUxJNXRvWWNNZmIyUEJjQUN0X2pBR0hrMFlNQ1ZuZDBvRlpQaE9Tc09WQ0E9czk2LWMiLCJ1cGRhdGVkX2F0IjoiMjAyNS0wNi0yOVQxMDozMjozMy4wMzlaIiwiZW1haWwiOiJ0aGVvZG9yMzQ5QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJpc3MiOiJodHRwczovL2Rldi1qN3RmdnEzNW9oaXhtNHlzLnVzLmF1dGgwLmNvbS8iLCJhdWQiOiJxdWhYMExjZEV3VGx1dlQzek1EYzFaNWN3SDU1QjZ5cSIsInN1YiI6Imdvb2dsZS1vYXV0aDJ8MTE4MDQzODk4NTY3OTA5NDI2NDY1IiwiaWF0IjoxNzUxMjkxNzk1LCJleHAiOjE3NTEzMjc3OTUsInNpZCI6IlpFYlV4Sm5QMDFrd24tcnFvWVIwcUdESzlsOVJQcGhQIiwibm9uY2UiOiJNMEtTeWNkVTB6OEFOLVBveUQ4Y2pBRElNYVhoWGxoeDJ0SjNmSGdwUTdZIn0.fYwHsewT1T2kpaEnMaOHFzidFirj6NOFvESJZ957YQqhOm4idffKJwbUJXaB60EbJNxirZ1PVBR64hffs_5aI_iwn3ZhKKdXlGYdSb5NaldwINTzioXtDANxtz5gaCxjcR3sUvdoQRztOsnlRFIExP6x_0uR9P4D_FkQ38Lj9SWleetfuE71TAtMZLWQ5FqcC23yms-UqSXviTNcVWXZdA6KUxETzBN_pCfKUPJdMSIU305fDsCUldzvRRfzBqjiuJZPI-oIBwGR4CGlAggUdt1UJy5kscixIBRZLpVTUJo0aro57NBIQzwWhiLpoqwXPUKXncxOSY8SCAa7LpOT2A";
}