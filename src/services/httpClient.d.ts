interface RequestOptions extends RequestInit {
    skipAuth?: boolean;
}
export declare function http<T>(path: string, options?: RequestOptions): Promise<T>;
export {};
