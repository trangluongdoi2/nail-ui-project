export default function BusinessInfo() {
  return (
    <section className="bg-white py-12 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Address */}
          <div>
            <h2 className="text-2xl font-bold text-black mb-2">
              Visit Us
            </h2>
            <p className="text-lg text-gray-700">
              2405 S. Winchester Blvd. Campbell, CA 95008
            </p>
          </div>

          {/* Phone */}
          <div>
            <p className="text-lg text-gray-700">
              <a
                href="tel:408-412-8861"
                className="hover:text-gray-900 transition-colors font-medium"
              >
                408-412-8861
              </a>
            </p>
          </div>

          {/* Policy Note */}
          <div className="pt-4">
            <p className="text-base text-gray-600 italic">
              Appointments and Walk-ins welcome
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
