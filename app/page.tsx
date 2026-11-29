import Link from "next/link";
import { getPage } from "@/lib/content";
import Prose from "@/components/Prose";

export default function Home() {
  // The home page body comes from content/pages/about.html, so editing that
  // one file updates both the home page and /about.
  const about = getPage(["about"])!;

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-photo" src="/images/site/unny.jpg" alt="Unny Nambudiripad" width={260} height={260} />
        <div>
          <h1 className="hero-title">
            Hello,
            <span>My name is Unny</span>
          </h1>
          <p className="hero-lede">
            I enjoy collaborating to create a more compassionate and just world. I try to amplify efforts to help
            animals, promote world peace, empower low income workers and much more.
          </p>
          <p className="hero-links">
            <Link className="pill pill-pink" href="/contact/">Contact me</Link>
            <Link className="pill pill-teal" href="/mailing-list/">Mailing list</Link>
            <Link className="pill pill-lime" href="/kidney/">My kidney donation</Link>
          </p>
        </div>
      </section>

      <Prose html={about.html} />
    </>
  );
}
