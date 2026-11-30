/**
 * Canonical TCPA / A2P 10DLC conversational SMS copy for XRP Roofing.
 * The checkbox label on every public lead form must match CONVERSATIONAL_SMS_CONSENT,
 * with the privacy and terms URLs shown as the link text.
 */

import { SITE_URL } from "@/lib/constants";

export const SMS_SENDER_NAME = "XRP Roofing";

export const PRIVACY_POLICY_URL = `${SITE_URL}/privacy-policy`;
export const TERMS_OF_SERVICE_URL = `${SITE_URL}/terms`;

/** Exact opt-in sentence. Do not shorten, restyle into fine print, or pre-check the box. */
export const CONVERSATIONAL_SMS_CONSENT =
  `By checking this box, I consent to receive Conversational SMS from XRP Roofing. Reply STOP to opt-out; Reply HELP for support; Message & data rates may apply; Messaging frequency may vary. Visit ${PRIVACY_POLICY_URL} to see our privacy policy and ${TERMS_OF_SERVICE_URL} for our Terms of Service.`;

/**
 * Program terms disclosure used on the Terms page. The form label already includes
 * STOP, HELP, rates, and frequency; this line repeats them in the SMS program terms.
 */
export const SMS_REQUIRED_DISCLOSURE =
  "Message frequency varies. Msg & data rates may apply. Reply STOP to opt out. Reply HELP for assistance.";
