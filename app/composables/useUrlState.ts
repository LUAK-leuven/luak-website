import { useRouteQuery } from '@vueuse/router';

export const useUrlState = <T extends QueryParam>(
  key: string,
  parse: (x: QueryParam) => T,
) => {
  const data = useRouteQuery(key, undefined, {
    transform: {
      get: (x) => {
        return parse(x);
      },
    },
  });
  return data;
};
