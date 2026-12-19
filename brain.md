# Kairologic: current brief

This is a concise showcase for decision-makers reviewing the team's configured case-management and workflow implementation. Keep the navy/blue/teal identity, large type, relevant imagery and useful interactive demonstrations.

Boss feedback: the website should present an outline rather than a detailed presentation.

Current sections: opening, three capabilities, delivery approach, security outline, enquiry form.

Do not add invented customers, testimonials, performance claims or certifications. Do not publish a telephone number or third-party platform brands in the marketing copy, with one approved exception: the Ops page may say Kairologic Ops is built on Salesforce (management decision, 2026-12-19). Do not claim Salesforce's certifications as our own, imply a partnership, or promise India hosting until it is confirmed. Agree supported platforms, underlying licences and delivery scope in technical/commercial discussions.

Primary body type: 22px desktop / 20px mobile. Important labels and controls should be comfortably readable. A compact vector identity should feel calm and corporate.

Security statements must reflect the actual agreed implementation. Enquiries are not stored in a database. `lib/enquiry-service.ts` emails each enquiry (Resend or SMTP, to `ENQUIRY_RECIPIENT_EMAIL`) and/or posts it to a Google Sheets webhook (`GOOGLE_SHEETS_WEBHOOK_URL`). Server logs hold only the enquiry ID and delivery result. There is no enquiry inbox page.

Current implementation and build instructions: docs/corporate-outline.md.
