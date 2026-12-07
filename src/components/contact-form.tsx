import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const projectTypes = ["Residential", "Commercial", "Renovation", "Interior Contracting", "Turnkey", "Maintenance", "Other"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }
  if (submitted) return <div className="form-confirmation" role="status"><p className="eyebrow">Enquiry prepared</p><h2>THANK YOU.</h2><p>Your details have been checked. Online delivery is being connected; please call or email us to send your enquiry now.</p><Button variant="outline" size="brand" onClick={() => setSubmitted(false)}>Edit enquiry</Button></div>;
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="name">Full Name</label><input id="name" name="name" autoComplete="name" required maxLength={100} /></div>
      <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={7} maxLength={20} pattern="[0-9+() \-]{7,20}" /></div>
      <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className="field"><label htmlFor="type">Project Type</label><select id="type" name="type" required defaultValue=""><option value="" disabled>Select a project type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></div>
      <div className="field field-wide"><label htmlFor="location">Location</label><input id="location" name="location" autoComplete="address-level2" required maxLength={120} /></div>
      <div className="field field-wide"><label htmlFor="requirement">Project Requirement</label><textarea id="requirement" name="requirement" rows={5} required minLength={10} maxLength={1200} /></div>
      <fieldset className="field field-wide"><legend>Preferred Contact Method</legend><div className="choice-row"><label><input type="radio" name="preferred" value="Phone" required /> Phone</label><label><input type="radio" name="preferred" value="WhatsApp" /> WhatsApp</label><label><input type="radio" name="preferred" value="Email" /> Email</label></div></fieldset>
      <Button type="submit" variant="gold" size="brand" className="form-submit">Submit enquiry <span aria-hidden="true">↗</span></Button>
      <p className="form-note">This preview checks your details but does not send them yet.</p>
    </form>
  );
}