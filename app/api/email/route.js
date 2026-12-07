import EmailModel from "@/lib/models/EmailModel";
import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";

async function ensureConnected() {
    await connectDB();
}

export async function POST(request) {
    try {
        await ensureConnected();

        const formData = await request.formData();
        const email = formData.get("email")?.toString().trim().toLowerCase();

        if (!email) {
            return NextResponse.json(
                { success: false, msg: "Please enter your email" },
                { status: 400 }
            );
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            return NextResponse.json(
                { success: false, msg: "Please enter a valid email" },
                { status: 400 }
            );
        }

        const existingEmail = await EmailModel.findOne({ email });
        if (existingEmail) {
            return NextResponse.json(
                { success: false, msg: "This email is already subscribed" },
                { status: 409 }
            );
        }

        await EmailModel.create({ email });
        return NextResponse.json({ success: true, msg: "Email Subscribed" });
    } catch (error) {
        console.error("Failed to subscribe email:", error);
        if (error.message === "MONGODB_URI is not configured") {
            return NextResponse.json(
                { success: false, msg: "Subscription service is not configured" },
                { status: 503 }
            );
        }
        return NextResponse.json(
            { success: false, msg: "Unable to subscribe right now" },
            { status: 500 }
        );
    }
}

export async function GET(request) {
    try {
        await ensureConnected();
        const emails = await EmailModel.find({});
        return NextResponse.json({ emails });
    } catch (error) {
        console.error("Failed to load emails:", error);
        return NextResponse.json(
            { success: false, msg: "Unable to load subscriptions" },
            { status: 500 }
        );
    }
}

export async function DELETE(request) {
    try {
        await ensureConnected();
        const id = request.nextUrl.searchParams.get("id");
        await EmailModel.findByIdAndDelete(id);
        return NextResponse.json({ success: true, msg: "Email Deleted" });
    } catch (error) {
        console.error("Failed to delete email:", error);
        return NextResponse.json(
            { success: false, msg: "Unable to delete subscription" },
            { status: 500 }
        );
    }
}