import Layout from '../../components/Layout'


export default function AnnouncingQuatra() {
  return (
    <Layout title="Announcing Quatra Innovations">
      <section className="max-w-5xl mx-auto px-6 py-16 text-gray-800">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-6">
          Announcing Quatra Innovations
        </h1>

        <p className="text-lg leading-relaxed mb-4">
          Quatra Innovations Pvt Ltd is redefining rugged automation and IoT solutions
          for infrastructure, defense, and surveillance industries.
        </p>

        <p className="text-lg leading-relaxed mb-4">
          Founded by Yashwanth Chityala and Gokulaprasad Muthuvel, Quatra focuses on building
          field-ready, weather-resistant technologies designed to withstand harsh
          conditions while delivering precision and reliability.
        </p>

        <p className="text-lg leading-relaxed mb-4">
          Our flagship product, <strong>LensClear</strong>, represents the next generation
          of intelligent lens maintenance — automating cleaning cycles, optimizing uptime,
          and ensuring clear vision in mission-critical surveillance systems.
        </p>

        <p className="text-gray-600 mt-10">
          © 2025 Quatra Innovations Pvt Ltd — All Rights Reserved.
        </p>
      </section>
    </Layout>
  )
}
