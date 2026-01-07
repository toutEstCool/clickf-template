/**
 * Custom Axios instance for Orval
 *
 * This is a wrapper around our main API instance
 * that Orval will use for all generated requests
 */
import { api } from './instance'

export const customInstance = <T>(config: any): Promise<T> => {
  return api(config).then(({ data }) => data)
}

export default customInstance
