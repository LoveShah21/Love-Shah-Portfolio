import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory sliding window rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 60 seconds
const MAX_REQUESTS = 3;

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; reset: number } {
    const now = Date.now();
    const limitData = rateLimitMap.get(ip);

    if (!limitData || now > limitData.resetTime) {
        const resetTime = now + RATE_LIMIT_WINDOW;
        rateLimitMap.set(ip, { count: 1, resetTime });
        return { allowed: true, remaining: MAX_REQUESTS - 1, reset: resetTime };
    }

    if (limitData.count >= MAX_REQUESTS) {
        return { allowed: false, remaining: 0, reset: limitData.resetTime };
    }

    limitData.count += 1;
    rateLimitMap.set(ip, limitData);
    return { allowed: true, remaining: MAX_REQUESTS - limitData.count, reset: limitData.resetTime };
}

export async function POST(request: Request) {
    try {
        const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";

        // 1. Rate Limiting Check
        const rateLimit = checkRateLimit(ip);
        if (!rateLimit.allowed) {
            return NextResponse.json(
                { 
                    error: "Too many contact submissions. Please wait a minute before trying again.", 
                    resetTime: rateLimit.reset 
                },
                { 
                    status: 429,
                    headers: {
                        "X-RateLimit-Limit": String(MAX_REQUESTS),
                        "X-RateLimit-Remaining": "0",
                        "X-RateLimit-Reset": String(rateLimit.reset)
                    }
                }
            );
        }

        // 2. Parse and Validate Payload
        let body;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
        }

        const { name, email, message } = body;

        // Validation bounds
        if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
            return NextResponse.json({ error: "Name must be between 2 and 100 characters." }, { status: 400 });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || typeof email !== "string" || !emailRegex.test(email)) {
            return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
        }

        if (!message || typeof message !== "string" || message.trim().length < 10 || message.trim().length > 2000) {
            return NextResponse.json({ error: "Message must be between 10 and 2000 characters." }, { status: 400 });
        }

        const cleanedName = name.trim();
        const cleanedEmail = email.trim().toLowerCase();
        const cleanedMessage = message.trim();

        // 3. SMTP Mail Configuration (Serverless Dispatch)
        const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
        const smtpPort = Number(process.env.SMTP_PORT) || 465;
        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;

        if (!smtpUser || !smtpPass) {
            console.error("[SMTP API] Serverless Mailer failed: SMTP_USER or SMTP_PASS environment variables are missing.");
            return NextResponse.json(
                { error: "Contact submission pipeline is misconfigured on the server. Please try again later." },
                { status: 500 }
            );
        }

        // Create nodemailer transporter
        const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465, // True for 465, false for other ports (587, 25)
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });

        // Setup mail parameters
        const mailOptions = {
            from: `"${cleanedName}" <${smtpUser}>`, // Must be from verified user to prevent SMTP server rejections
            replyTo: cleanedEmail, // Enables replying directly to the sender in email clients
            to: "loveshah4682@gmail.com",
            subject: `💼 Portfolio Submission: Message from ${cleanedName}`,
            text: `Portfolio Contact Submission\n\nName: ${cleanedName}\nEmail: ${cleanedEmail}\n\nMessage:\n${cleanedMessage}\n\nSent from IP: ${ip}\nTimestamp: ${new Date().toISOString()}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 25px; color: #333; background-color: #fcfcfc; border-radius: 12px; border: 1px solid #eaeaea; max-width: 600px; margin: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                    <h2 style="color: #3b82f6; border-bottom: 2px solid #eaeaea; padding-bottom: 12px; margin-top: 0; font-weight: 800; font-size: 20px;">Portfolio Contact Submission</h2>
                    <table style="width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 14px;">
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; width: 90px; color: #666;">Name:</td>
                            <td style="padding: 8px 0; color: #111; font-weight: 500;">${cleanedName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: #666;">Email:</td>
                            <td style="padding: 8px 0;"><a href="mailto:${cleanedEmail}" style="color: #3b82f6; text-decoration: none; font-weight: 500;">${cleanedEmail}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: #666;">Client IP:</td>
                            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #555;">${ip}</td>
                        </tr>
                    </table>
                    <div style="background-color: #f7f7f8; padding: 18px; border-radius: 8px; border: 1px solid #e1e1e3; font-style: italic; white-space: pre-wrap; line-height: 1.6; color: #222; font-size: 14px;">
                        ${cleanedMessage}
                    </div>
                    <p style="font-size: 11px; color: #999; margin-top: 25px; text-align: center; border-top: 1px dashed #e5e5e5; padding-top: 15px; font-family: monospace;">
                        This transmission was securely routed from your Serverless Portfolio Contact Form.
                    </p>
                </div>
            `,
        };

        // Dispatch mail
        await transporter.sendMail(mailOptions);
        console.log(`[SMTP API] Contact message from ${cleanedEmail} successfully dispatched to loveshah4682@gmail.com.`);

        return NextResponse.json(
            { 
                success: true, 
                message: "Message sent successfully! I will reach out soon." 
            },
            {
                status: 200,
                headers: {
                    "X-RateLimit-Limit": String(MAX_REQUESTS),
                    "X-RateLimit-Remaining": String(rateLimit.remaining),
                    "X-RateLimit-Reset": String(rateLimit.reset)
                }
            }
        );

    } catch (error) {
        console.error("Contact SMTP API routing error:", error instanceof Error ? error.message : error);
        return NextResponse.json(
            { error: "An internal server error occurred while sending your message." },
            { status: 500 }
        );
    }
}
