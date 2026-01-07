import { BackgroundPaths } from "@/components/ui/background-paths"
import { PROFILE } from "@/lib/data"

export default function Hero() {
    return <BackgroundPaths title={PROFILE.name} />
}
