import { PRIVACY_POLICY_URL, SMS_TERMS_URL, TERMS_OF_SERVICE_URL } from "@/lib/sms-compliance";

/**
 * Optional conversational SMS opt-in. Unchecked by default (no defaultChecked / checked)
 * and not required. The label text is the A2P consent sentence, with the privacy and
 * terms URLs as the visible link text.
 */
export default function SmsConsentCheckbox({ id }: { id: string }) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        name="smsConsent"
        type="checkbox"
        value="true"
        className="mt-1 h-4 w-4 shrink-0 accent-orange-600"
      />
      <label htmlFor={id} className="cursor-pointer text-base font-normal leading-relaxed text-gray-900">
        By checking this box, I consent to receive Conversational SMS from XRP Roofing. Reply STOP to opt-out; Reply HELP for support; Message &amp; data rates may apply; Messaging frequency may vary. Visit{" "}
        <a
          href={PRIVACY_POLICY_URL}
          className="font-medium text-orange-700 underline underline-offset-2 break-all"
        >
          {PRIVACY_POLICY_URL}
        </a>{" "}
        to see our privacy policy and{" "}
        <a
          href={SMS_TERMS_URL}
          className="font-medium text-orange-700 underline underline-offset-2 break-all"
        >
          {TERMS_OF_SERVICE_URL}
        </a>{" "}
        for our Terms of Service.
      </label>
    </div>
  );
}
