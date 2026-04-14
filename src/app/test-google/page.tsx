import TestGoogle from "@/temp/TestGoogle";
import { Suspense } from "react";

export default function TestGooglePage() {
    return (
        <Suspense fallback={null}>
            <TestGoogle />
        </Suspense>
    )
}