import { Input } from "@/components/ui/input";
import { Bell, BellOff, Download, Menu, Search, X, Zap } from "lucide-react";
import { useState } from "react";
import { usePWA } from "../hooks/usePWA";

const CATEGORIES = [
  "HOME",
  "TECH",
  "FINANCE",
  "WORLD",
  "SPORTS",
  "POLITICS",
  "CULTURE",
];

interface NavbarProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Navbar({
  activeCategory,
  onCategoryChange,
  onSearch,
  searchQuery,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    isInstallable,
    isInstalled,
    installApp,
    notificationPermission,
    requestPushPermission,
  } = usePWA();

  const handleSearchToggle = () => {
    setSearchOpen((prev) => !prev);
    if (searchOpen) onSearch("");
  };

  const getBellIcon = () => {
    if (notificationPermission === "denied") {
      return <BellOff size={16} style={{ color: "var(--text-secondary)" }} />;
    }
    if (notificationPermission === "granted") {
      return (
        <Bell
          size={16}
          style={{ color: "var(--accent-blue)" }}
          fill="var(--accent-blue)"
        />
      );
    }
    return <Bell size={16} style={{ color: "var(--text-secondary)" }} />;
  };

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <nav className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-2 shrink-0"
          onClick={() => onCategoryChange("HOME")}
          data-ocid="nav.link"
        >
          <div
            className="w-7 h-7 rounded flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-blue)" }}
          >
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            JustNow<span style={{ color: "var(--accent-blue)" }}>Publish</span>
          </span>
        </button>

        {/* Desktop category links */}
        <div className="hidden lg:flex items-center gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid="nav.link"
              onClick={() => onCategoryChange(cat)}
              className="px-3 py-1 text-xs font-semibold tracking-widest uppercase transition-colors rounded"
              style={{
                color:
                  activeCategory === cat
                    ? "var(--accent-blue)"
                    : "var(--text-secondary)",
                borderBottom:
                  activeCategory === cat
                    ? "2px solid var(--accent-blue)"
                    : "2px solid transparent",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* LIVE indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold tracking-widest">
            <span
              className="live-dot inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "#FF5B6B" }}
            />
            <span style={{ color: "#FF5B6B" }}>LIVE</span>
          </div>

          {/* Install App button */}
          {isInstallable && !isInstalled && (
            <button
              type="button"
              onClick={installApp}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "var(--accent-blue)",
                color: "#fff",
              }}
              title="Install JustNowPublish app"
              data-ocid="nav.primary_button"
            >
              <Download size={13} />
              Install
            </button>
          )}

          {/* Push notification bell */}
          <button
            type="button"
            onClick={
              notificationPermission !== "granted"
                ? requestPushPermission
                : undefined
            }
            className="p-1.5 rounded transition-colors hover:bg-white/5"
            aria-label={
              notificationPermission === "granted"
                ? "Notifications enabled"
                : notificationPermission === "denied"
                  ? "Notifications blocked"
                  : "Enable notifications"
            }
            title={
              notificationPermission === "granted"
                ? "Notifications enabled"
                : notificationPermission === "denied"
                  ? "Notifications blocked by browser"
                  : "Enable notifications"
            }
            disabled={notificationPermission === "denied"}
            style={{
              cursor:
                notificationPermission === "denied" ? "not-allowed" : "pointer",
            }}
            data-ocid="nav.toggle"
          >
            {getBellIcon()}
          </button>

          {/* Search */}
          {searchOpen ? (
            <div className="search-overlay flex items-center gap-2">
              <Input
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search news..."
                className="w-48 h-8 text-sm"
                style={{
                  backgroundColor: "var(--card-bg)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
                data-ocid="nav.search_input"
              />
              <button
                type="button"
                onClick={handleSearchToggle}
                aria-label="Close search"
              >
                <X size={18} style={{ color: "var(--text-secondary)" }} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSearchToggle}
              className="p-1.5 rounded transition-colors hover:bg-white/5"
              aria-label="Open search"
              data-ocid="nav.search_input"
            >
              <Search size={18} style={{ color: "var(--text-secondary)" }} />
            </button>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-1.5 rounded hover:bg-white/5"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? (
              <X size={20} style={{ color: "var(--text-primary)" }} />
            ) : (
              <Menu size={20} style={{ color: "var(--text-primary)" }} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu lg:hidden px-6 pb-4 flex flex-col gap-1"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                onCategoryChange(cat);
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 text-sm font-semibold tracking-wider uppercase rounded transition-colors"
              style={{
                color:
                  activeCategory === cat
                    ? "var(--accent-blue)"
                    : "var(--text-secondary)",
                backgroundColor:
                  activeCategory === cat
                    ? "rgba(34,184,255,0.08)"
                    : "transparent",
              }}
              data-ocid="nav.link"
            >
              {cat}
            </button>
          ))}

          {/* Mobile install button */}
          {isInstallable && !isInstalled && (
            <button
              type="button"
              onClick={installApp}
              className="flex items-center gap-2 px-3 py-2 mt-1 text-sm font-semibold rounded transition-colors"
              style={{
                color: "var(--accent-blue)",
                backgroundColor: "rgba(34,184,255,0.08)",
              }}
              data-ocid="nav.primary_button"
            >
              <Download size={15} />
              Install App
            </button>
          )}
        </div>
      )}
    </header>
  );
}
