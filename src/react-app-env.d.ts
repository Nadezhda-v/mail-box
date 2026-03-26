/// <reference types="react-scripts" />

declare namespace NodeJS {
  interface ProcessEnv {
    readonly REACT_APP_FRAUDCAT_USERNAME?: string;
    readonly REACT_APP_FRAUDCAT_PASSWORD?: string;
    readonly REACT_APP_FRAUDCAT_TENANCY_NAME?: string;
    readonly REACT_APP_API_BASE_URL?: string;
  }
}
