import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Arena soccer",
  description:
    "Baltimore Kings arena players now play with the Salisbury Steaks in the PRO-SA Indoor Soccer League.",
}

export default function MASL3Page() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Arena soccer
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Kings arena players now play with the Salisbury Steaks in the PRO-SA Indoor Soccer
          League. Home games are at GOALS Baltimore in Catonsville, January 1 to April 18, 2027.
        </p>
        <div className="mt-8">
          <Link href="/teams/salisbury-steaks">
            <Button className="rounded-full bg-accent font-heading font-semibold text-ink hover:bg-accent/90">
              Salisbury Steaks
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
