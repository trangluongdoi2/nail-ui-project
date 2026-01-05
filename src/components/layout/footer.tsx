export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="text-lg font-bold mb-4">THE VALLEY NAIL BAR</h3>
              <p className="text-gray-300 text-sm">
                Professional nail care services in Campbell, CA. We specialize in
                manicures, pedicures, acrylics, and waxing.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>2405 S. Winchester Blvd.</li>
                <li>Campbell, CA 95008</li>
                <li>
                  <a
                    href="tel:408-412-8861"
                    className="hover:text-white transition-colors"
                  >
                    408-412-8861
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-lg font-bold mb-4">Hours</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Monday - Friday: 9:30 AM - 7:30 PM</li>
                <li>Saturday: 9:00 AM - 7:00 PM</li>
                <li>Sunday: 10:00 AM - 6:00 PM</li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
            <p>&copy; {currentYear} The Valley Nail Bar. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
