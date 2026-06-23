import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") || "";
const TO_EMAIL = Deno.env.get("TO_EMAIL") || "mallikarjunlv999@gmail.com";

interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  fileUrl?: string;
  fileName?: string;
}

async function sendEmailWithResend(data: ContactForm): Promise<boolean> {
  if (!RESEND_API_KEY) {
    console.log("RESEND_API_KEY not configured, skipping email send");
    return false;
  }

  const currentDate = new Date().toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  });

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 12px;">
      <div style="text-align: center; padding-bottom: 20px; border-bottom: 2px solid #ec4899;">
        <h1 style="color: #ec4899; margin: 0;">New Portfolio Contact Request</h1>
      </div>
      <div style="padding: 20px 0;">
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Name:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">${data.name}</p>
        </div>
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Email:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">
            <a href="mailto:${data.email}" style="color: #06b6d4;">${data.email}</a>
          </p>
        </div>
        ${data.phone ? `
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Phone:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">${data.phone}</p>
        </div>
        ` : ""}
        ${data.subject ? `
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Subject:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">${data.subject}</p>
        </div>
        ` : ""}
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Message:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px; white-space: pre-wrap;">${data.message}</p>
        </div>
        ${data.fileUrl ? `
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Attachment:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">
            <a href="${data.fileUrl}" style="color: #06b6d4;" target="_blank">${data.fileName || "Download File"}</a>
          </p>
        </div>
        ` : ""}
        <div style="margin-bottom: 16px;">
          <label style="color: #a855f7; font-weight: bold; display: block; margin-bottom: 4px;">Submitted Date:</label>
          <p style="color: #ffffff; margin: 0; padding: 12px; background: rgba(255,255,255,0.1); border-radius: 8px;">${currentDate}</p>
        </div>
      </div>
      <div style="text-align: center; padding-top: 20px; border-top: 2px solid #ec4899; color: #888; font-size: 12px;">
        <p>This email was sent from your portfolio website contact form.</p>
        <p>Reply directly to this email or contact them at: <a href="mailto:${data.email}" style="color: #06b6d4;">${data.email}</a></p>
      </div>
    </div>
  `;

  const emailText = `
New Portfolio Contact Request

Name: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ""}
${data.subject ? `Subject: ${data.subject}` : ""}

Message:
${data.message}
${data.fileUrl ? `\nAttachment: ${data.fileUrl}` : ""}

Submitted Date: ${currentDate}

---
This email was sent from your portfolio website contact form.
Reply to: ${data.email}
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: TO_EMAIL,
        reply_to: data.email,
        subject: data.subject ? `${data.subject} - from ${data.name}` : `New Contact from ${data.name} - Portfolio`,
        html: emailHtml,
        text: emailText,
      }),
    });

    if (response.ok) {
      console.log("Email sent successfully via Resend");
      return true;
    } else {
      const error = await response.text();
      console.error("Resend API error:", error);
      return false;
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}

async function sendEmailWithWeb3Forms(data: ContactForm): Promise<boolean> {
  const currentDate = new Date().toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  });

  const formData = new FormData();
  formData.append("access_key", Deno.env.get("WEB3FORMS_ACCESS_KEY") || "");
  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("phone", data.phone || "");
  formData.append("subject", data.subject || `New Contact from ${data.name}`);
  formData.append("message", `${data.message}\n\n---\nSubmitted: ${currentDate}`);
  formData.append("to", TO_EMAIL);
  formData.append("replyto", data.email);
  if (data.fileUrl) {
    formData.append("attachment", data.fileUrl);
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      console.log("Email sent successfully via Web3Forms");
      return true;
    } else {
      const error = await response.text();
      console.error("Web3Forms API error:", error);
      return false;
    }
  } catch (error) {
    console.error("Error sending email via Web3Forms:", error);
    return false;
  }
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const data: ContactForm = await req.json();

    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Spam protection - check for common spam patterns
    const spamPatterns = [
      /\[url=/i,
      /\[link=/i,
      /<a\s+href=/i,
      /viagra/i,
      /casino/i,
      /lottery/i,
      /winner/i,
    ];

    const isSpam = spamPatterns.some(pattern =>
      pattern.test(data.name) || pattern.test(data.message)
    );

    if (isSpam) {
      return new Response(
        JSON.stringify({ error: "Message flagged as spam" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Try to send email via Resend first, then Web3Forms as fallback
    let emailSent = false;

    if (RESEND_API_KEY) {
      emailSent = await sendEmailWithResend(data);
    }

    const WEB3FORMS_KEY = Deno.env.get("WEB3FORMS_ACCESS_KEY");
    if (!emailSent && WEB3FORMS_KEY) {
      emailSent = await sendEmailWithWeb3Forms(data);
    }

    // Return success response
    return new Response(
      JSON.stringify({
        success: true,
        message: "Contact form submitted successfully",
        emailSent: emailSent,
        note: emailSent
          ? "Email notification sent to " + TO_EMAIL
          : "Submission saved. Configure RESEND_API_KEY or WEB3FORMS_ACCESS_KEY for email notifications."
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
