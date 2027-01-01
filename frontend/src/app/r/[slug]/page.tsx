import { notFound } from "next/navigation";
import WraperSec from "./WraperSec";
import { Metadata } from "next";

 

// export const metadata: Metadata = {

//   title: data.name,
//   description: "Generate Review by AI",
//   keywords: 'Online Review Generator'
// };

export default async function page({ params }: { params: Promise<{ slug: string }> }) {
  // console.log('page')
  const { slug } = await params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BUSINESS_URL}/${slug}/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  })
  // .then(r => r.json())
  // .catch(e => console.log(e))

  // console.log(res)
  if (!res.ok) {
    notFound()
  }

  const data = await res.json()
  // console.log(data)



  return (
    <div>
      {!!data && <WraperSec data={data} slug={slug} />}

    </div>
  )
}
