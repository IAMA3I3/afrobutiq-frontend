"use client";

import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function TestGoogle() {
    return (
        <GoogleLogin
            onSuccess={async (res) => {
                try {
                    const response = await axios.post(
                        "http://localhost:5000/api/v1/auth/google",
                        { idToken: res.credential },
                        { withCredentials: true }
                    );
                    console.log("✅ Google login success:", response.data);
                } catch (err: any) {
                    console.error("❌ Backend error:", err.response?.data || err.message);
                }
            }}
            onError={() => console.error("❌ Google login failed")}
        />
    );
}