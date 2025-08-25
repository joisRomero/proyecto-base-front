export interface ResponseApi<T> {
    succeeded: boolean,
    message: string,
    errors: string[],
    data: T
}