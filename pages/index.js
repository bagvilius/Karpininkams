import Head from 'next/head'
import dynamic from 'next/dynamic'
const Store = dynamic(()=>import('../components/Store'), { ssr: false })
export default function Home(){
  return (
    <>
      <Head><title>Karpių Parduotuvė</title></Head>
      <Store />
    </>
  )
}
