export function Footer() {
  return (
    <footer className="bg-forest-950 border-t border-forest-800/30">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <img src="/logo.png" alt="Plant Matter" className="h-49 w-auto mb-2" />
            <p className="text-mist text-xs tracking-wide">THERAPEUTICS PTY LTD</p>
            <p className="text-mist/50 text-xs mt-1">Melbourne, Australia</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs uppercase tracking-wider">
            <a href="/wholesale" className="text-mist hover:text-cream transition-colors">Partners</a>
            <span className="text-forest-700">|</span>
            <a href="#" className="text-mist hover:text-cream transition-colors">Privacy</a>
            <span className="text-forest-700">|</span>
            <a href="#" className="text-mist hover:text-cream transition-colors">Terms</a>
            <span className="text-forest-700">|</span>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-mist hover:text-cream transition-colors" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-10 pt-8 border-t border-forest-800/20">
          <p className="text-mist/40 text-xs leading-relaxed max-w-3xl">
            Plant Matter Therapeutics operates within the framework of Australian therapeutic goods regulations. Medicinal cannabis products are accessed through authorised pathways and licensed healthcare professionals.
          </p>
          <p className="text-mist/30 text-xs mt-4">
            &copy; {new Date().getFullYear()} Plant Matter Therapeutics Pty Ltd. All rights reserved.
          </p>
          <p className="text-forest-700/40 text-[10px] mt-6">Seriously good product.</p>
        </div>
      </div>
    </footer>
  )
}
