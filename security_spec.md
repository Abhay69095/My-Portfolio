# Security Specification & Test Payloads

## Data Invariants
1. **Public Showcase Integrity**: General visitors can view public portfolio contents (`projects`, `skills`, `timeline`, `certifications`, `portfolio/{configDoc}`, `portraitPresets`) without authentication so the portfolio functions as a public showcase.
2. **Inquiry Submissions**: Visitors can submit a contact message to `/messages/{messageId}` with validated fields (name, email, message) and max lengths. Visitors cannot read, list, update, or delete other people's messages.
3. **Admin Privileges**: Only verified admin users (`sononeabhay6@gmail.com` or admins registered in Firestore) can perform write operations on portfolio configuration, projects, skills, timeline, certifications, presets, and read/delete contact messages.
4. **Analytics Atomic Increments**: The view count in `/portfolio/analytics` allows atomic increments for page visits.
5. **Denial of Wallet Protection**: All string fields and payload sizes are capped with `.size() <= MAX` bounds and document IDs are validated with `isValidId()`.

## Dirty Dozen Payloads (Targeting Vulnerability Vectors)
1. **Unauthenticated Project Deletion**: Anonymous user attempting `DELETE /projects/proj-1` -> PERMISSION_DENIED.
2. **Unauthenticated Project Creation**: Anonymous user attempting `POST /projects/hacked` -> PERMISSION_DENIED.
3. **Public Reading of Messages**: Unauthenticated user attempting `GET /messages` or `GET /messages/msg-1` -> PERMISSION_DENIED.
4. **Message Modification**: User attempting `UPDATE /messages/msg-1` -> PERMISSION_DENIED (messages are write-once append-only).
5. **Oversized Message Payload**: Malicious user attempting `POST /messages/msg-huge` with a 100KB message string -> PERMISSION_DENIED.
6. **Malformed Email Spoofing**: Attempt to update `/portfolio/profile` claiming admin role without verified admin credentials -> PERMISSION_DENIED.
7. **Path Variable Poisoning**: Attempting to create document with 2KB string ID -> PERMISSION_DENIED.
8. **Shadow Field Injection**: Attempting to inject hidden `systemOverride: true` field into a project -> PERMISSION_DENIED.
9. **Unauthenticated Timeline Tampering**: Attempting `PUT /timeline/item-1` -> PERMISSION_DENIED.
10. **Certifications Hijack**: Attempting `DELETE /certifications/01` without admin credentials -> PERMISSION_DENIED.
11. **Negative View Count Tampering**: Setting view count to -99999 or non-numeric types -> PERMISSION_DENIED.
12. **Catch-All Default Deny**: Querying arbitrary path `/internal_data/secrets` -> PERMISSION_DENIED.
