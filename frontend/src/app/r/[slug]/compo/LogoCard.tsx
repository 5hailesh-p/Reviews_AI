import { Check, ShieldCheck, } from "lucide-react";
import Image from "next/image";

export default function LogoCard({ data }: any) {
    return (


        <div className="flex flex-col items-center text-center px-6 pt-9 pb-7">

            <div className="relative mb-5">

                <div className="size-24 rounded-2xl border border-border bg-secondary flex items-center justify-center overflow-hidden shadow-sm">


                    {data.logo ? <Image
                        width='100'
                        height='100'
                        loading="eager"
                        src={data.logo}
                        alt={data.name}
                        className="w-full h-full  object-cover"
                    />
                        :
                        <span className="text-3xl font-bold text-primary">
                            {data.name[0]}
                        </span>
                    }


                </div>

                <div className="absolute -bottom-2 -right-2 size-8 rounded-full bg-primary text-primary-foreground border-4 border-card flex items-center justify-center">

                    <Check size={16} />

                </div>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {data.name}
            </h1>

            <p className="text-sm text-muted-foreground mt-2">
                We value your feedback!
            </p>

            <div className="flex items-center justify-center gap-2 mt-7 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" />
                Your feedback is valuable to us
            </div>

        </div>

    )
}
