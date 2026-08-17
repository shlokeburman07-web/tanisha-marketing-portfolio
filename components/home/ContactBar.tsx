import { Mail, Phone } from "lucide-react";

const PHONE = "7679220658";
const EMAIL = "tanisha.agarwal25mh@ibsindia.org";

export function ContactBar() {
  return (
    <address className="contact-bar" aria-label="Contact information">
      <a className="contact-link" href={`tel:+91${PHONE}`} aria-label={`Call ${PHONE}`}>
        <span className="contact-icon" aria-hidden="true">
          <Phone size={12} strokeWidth={2.5} />
        </span>
        <span>{PHONE}</span>
      </a>

      <a className="contact-link contact-link--email" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
        <span className="contact-icon" aria-hidden="true">
          <Mail size={12} strokeWidth={2.5} />
        </span>
        <span>{EMAIL}</span>
      </a>
    </address>
  );
}
