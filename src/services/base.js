import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
export const courseApi = createApi({
  reducerPath: 'courseApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8080/' }),
  endpoints: (builder) => ({
    getAllCourses: builder.query({
      query: () => `courses`,
    }),
  }),
})

export const { useGetAllCoursesQuery } = courseApi;