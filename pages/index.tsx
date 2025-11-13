import React from 'react'
import Head from 'next/head'
import Nav from '../components/Nav'
import { sum } from '../utils/calc'

export default function Home() {
  const items = ['one', 'two', 'three']

  // BUG: off-by-one — using length instead of length - 1 when accessing
  const lastItem = items[items.length] // undefined, should be items[items.length - 1]

  return (
    <>
      <Head>
        <title>Home</title>
      </Head>
      <Nav />
      <main>
        <h1>Welcome</h1>
        <p>Last item: {lastItem}</p>
        <p>Sum: {sum(2, 3)}</p>
      </main>
    </>
  )
}
