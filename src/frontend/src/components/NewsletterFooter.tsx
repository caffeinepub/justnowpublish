import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Linkedin, Rss, Twitter, Youtube, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FOOTER_LINKS = {
  Company: ["About Us", "Careers", "Press Room", "Advertise", "Contact"],
  Categories: [
    "Technology",
    "Finance",
    "World News",
    "Sports",
    "Politics",
    "Culture",
  ],
  Resources: ["RSS Feed", "Newsletter", "Mobile App", "API Access", "Sitemap"],
  Legal: ["Privacy Policy", "Terms of Use", "Cookie Policy", "GDPR"],
};

export function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
    toast.success(
      "You're subscribed! Check your inbox for the first newsletter.",
    );
    setEmail("");
  };

  return (
    <footer>
      {/* Newsletter panel */}
      <div
        className="py-14 px-6"
        style={{
          background: "linear-gradient(135deg, #0A1A2F 0%, #061020 100%)",
          borderTop: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{
                backgroundColor: "rgba(34,184,255,0.1)",
                color: "var(--accent-blue)",
              }}
            >
              <Rss size={12} />
              Newsletter Signup
            </div>
            <h3
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Stay Informed.
              <span style={{ color: "var(--accent-cyan)" }}>
                {" "}
                Subscribe Now.
              </span>
            </h3>
            <p
              className="text-sm mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              Get breaking news and top stories delivered to your inbox every
              morning. No spam, ever.
            </p>

            {submitted ? (
              <div
                className="py-4 px-6 rounded-lg text-sm font-semibold"
                style={{
                  backgroundColor: "rgba(53,208,127,0.15)",
                  color: "var(--market-up)",
                }}
                data-ocid="newsletter.success_state"
              >
                ✓ You're subscribed! Welcome to JustNowPublish.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                  data-ocid="newsletter.input"
                />
                <Button
                  type="submit"
                  className="font-bold shrink-0"
                  style={{
                    backgroundColor: "var(--accent-cyan)",
                    color: "var(--nav-bg)",
                  }}
                  data-ocid="newsletter.submit_button"
                >
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div
        className="py-12 px-6"
        style={{
          backgroundColor: "#060E1C",
          borderTop: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-10">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-8 h-8 rounded flex items-center justify-center"
                  style={{ backgroundColor: "var(--accent-blue)" }}
                >
                  <Zap size={16} className="text-white" fill="white" />
                </div>
                <span
                  className="font-bold text-lg"
                  style={{ color: "var(--text-primary)" }}
                >
                  JustNow
                  <span style={{ color: "var(--accent-blue)" }}>Publish</span>
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                Your premier source for breaking news, real-time market data,
                and in-depth analysis across technology, finance, world events,
                and sports.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-3">
                {[
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Linkedin, label: "LinkedIn" },
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="https://justnowpublish.com"
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: "var(--card-bg)",
                      color: "var(--text-muted)",
                      border: "1px solid var(--border-color)",
                    }}
                    data-ocid="footer.link"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <h4
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {heading}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="/"
                        className="text-sm transition-colors hover:text-[var(--accent-blue)]"
                        style={{ color: "var(--text-muted)" }}
                        data-ocid="footer.link"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Legal strip */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs"
            style={{
              borderTop: "1px solid var(--border-color)",
              color: "var(--text-muted)",
            }}
          >
            <span>
              © {new Date().getFullYear()} JustNowPublish. All rights reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-blue)] transition-colors"
            >
              Built with ♥ using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
