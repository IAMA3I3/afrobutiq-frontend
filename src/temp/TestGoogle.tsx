"use client";

import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useSearchParams } from "next/navigation";

export default function TestGoogle() {
    const searchParams = useSearchParams()
    const ref = searchParams.get("ref")

    return (
        <GoogleLogin
            onSuccess={async (res) => {
                try {
                    console.log(ref)
                    const response = await axios.post(
                        "http://localhost:5000/api/v1/auth/google",
                        {
                            idToken: res.credential,
                            referredBy: ref || undefined
                        },
                        { withCredentials: true }
                    );
                    console.log("✅ Google login success:", response.data);
                } catch (err: any) {
                    console.error("❌ Backend error:", err.response?.data?.message || err.message);
                }
            }}
            onError={() => console.error("❌ Google login failed")}
        />
    );
}