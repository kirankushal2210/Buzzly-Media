import {pageMetadata} from "@/lib/page-metadata";
import {Shell} from "@/components/Showcase";
import {ContactForm} from "@/components/ContactForm";
import {whatsappLink} from "@/lib/site";
import Link from "@/components/Link";
export const metadata = pageMetadata("Contact Buzzly", "Tell Buzzly about your business and request a discovery call with the media team.", "/contact");
export default function Contact(){
 const phone=process.env.NEXT_PUBLIC_PHONE_NUMBER?.replace(/[\s()-]/g,"");
 const whatsapp=whatsappLink();
 return <Shell><section className="v-section v-split v-contact">
 <div><h1>Let’s <em>talk.</em></h1><p>Tell us about your business. Our team will follow up to discuss your channels and what you’d like to create.</p>
 <div className="v-actions">{phone && /^\+?\d{8,15}$/.test(phone)&&<a className="v-outline" href={"tel:"+phone}>Call {phone}</a>}{whatsapp&&<a className="v-outline" href={whatsapp}>WhatsApp ↗</a>}</div></div>
 <div id="lead-form"><h2>Request a discovery call</h2><ContactForm/><p>We use your details to respond to your enquiry. <Link href="/privacy">Privacy policy</Link></p></div>
 </section></Shell>
}