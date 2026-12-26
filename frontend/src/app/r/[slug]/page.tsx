import { notFound } from "next/navigation";
import LogoCard from "./compo/LogoCard";
import StarSelect from "./compo/StarSelect";
import ReviewSec from "./compo/ReviewSec";
import WraperSec from "./WraperSec";


export default async function page({ params }: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const res = await fetch(`${process.env.BACKEND_BASE_URL}/public/businesses/${slug}/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  })
  // .then(r => r.json())
  // .catch(e => console.log(e))

  console.log(res)
  if (!res.ok) {
    notFound()
  }

  const data = await res.json()
  // console.log(data)
  return (
    <div>
      <WraperSec data={data} slug={slug} />

    </div>
  )
}
