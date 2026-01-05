interface Service {
  id: string
  title: string
  description: string
  services: string[]
}

const servicesData: Service[] = [
  {
    id: 'manicure',
    title: 'Manicure',
    description: 'Professional manicure services to keep your nails looking their best',
    services: [
      'Classic Manicure',
      'Gel Manicure',
      'French Manicure',
      'Paraffin Manicure',
      'Spa Manicure',
    ],
  },
  {
    id: 'pedicure',
    title: 'Pedicure',
    description: 'Relaxing pedicure treatments for beautiful, healthy feet',
    services: [
      'Classic Pedicure',
      'Gel Pedicure',
      'French Pedicure',
      'Spa Pedicure',
      'Deluxe Pedicure',
    ],
  },
  {
    id: 'acrylic',
    title: 'Acrylic',
    description: 'High-quality acrylic nail enhancements and designs',
    services: [
      'Full Set Acrylic',
      'Acrylic Fill',
      'Acrylic with Design',
      'Acrylic Removal',
      'Nail Repair',
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing',
    description: 'Professional waxing services for smooth, beautiful skin',
    services: [
      'Eyebrow Wax',
      'Lip Wax',
      'Chin Wax',
      'Face Wax',
      'Arm Wax',
    ],
  },
]

export default function Services() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-2xl font-bold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.services.map((item, index) => (
                    <li
                      key={index}
                      className="text-gray-700 flex items-start"
                    >
                      <span className="mr-2 text-black">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
