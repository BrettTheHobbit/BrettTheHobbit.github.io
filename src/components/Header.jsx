import { useEffect, useRef, useState } from "react"

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
  { label: "Résumé", href: "/Brett_Hobbs_Resume.pdf", external: true },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-paper focus:text-ink focus:px-3 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-serif text-lg hover:text-accent-light transition-colors">
          Brett Hobbs
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="md:hidden text-sm px-3 py-3 -mr-3 hover:text-accent-light transition-colors"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-menu"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} md:block absolute md:static top-14 inset-x-0 bg-ink border-t border-muted md:border-0`}
        >
          <ul className="max-w-5xl mx-auto px-6 py-4 md:p-0 flex flex-col md:flex-row gap-4 md:gap-6 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-accent-light transition-colors"
                  {...(link.external && { target: "_blank", rel: "noreferrer" })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
