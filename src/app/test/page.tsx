'use client';

import React from 'react'
import { trpc } from '@/lib/trpc';

export default function Page() {
  const { data, isLoading, error } = trpc.testAuth.useQuery({
    text: "client",
  });

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>Hello {data.user.name}</p>}
    </>
  )
}
