export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
{/* Navbar */}
<nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/90 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

    <h1 className="text-2xl font-bold">
      Faizan Systems
    </h1>

    <div className="hidden items-center gap-8 md:flex">
      <a href="#services" className="hover:text-blue-500">Services</a>
      <a href="#about" className="hover:text-blue-500">Meet Faizan</a>
      <a href="#solutions" className="hover:text-blue-500">Solutions</a>
      <a href="#contact" className="hover:text-blue-500">Contact</a>

      
    </div>

  </div>
</nav>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          {/* Left Side */}
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
              AI Automation Agency
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Automate Your
              <br />
              Business with AI
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Hi, I'm Faizan, Founder of Faizan Systems.
              We build AI systems that qualify leads, book appointments,
              automate customer support and eliminate repetitive work so
              businesses can scale faster.
            </p>

            <div className="mt-10 flex gap-4">
              

              <a
  href="#solutions"
  className="rounded-xl border border-zinc-700 px-6 py-4 font-semibold transition hover:bg-zinc-800"
>
  View My Work
</a>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <div className="relative">

              <img
  src="/faizan.png.PNG"
  alt="Faizan"
  className="h-[520px] w-[400px] rounded-3xl object-cover shadow-2xl"
/>

              <div className="absolute bottom-6 left-6 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3">
                <h3 className="text-lg font-bold">
                  Faizan
                </h3>

                <p className="text-sm text-gray-400">
                  Founder • Faizan Systems
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>
<section className="bg-zinc-950 py-20 px-6">
  <div className="mx-auto max-w-6xl">
    <h2 className="text-4xl font-bold text-center mb-4">
      Our Services
    </h2>

    <p className="text-center text-gray-400 mb-12">
      We build AI automation systems that save businesses time and increase revenue.
    </p>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-zinc-800 p-6 bg-zinc-900">
        <h3 className="text-xl font-semibold mb-3">
          AI Appointment Booking
        </h3>
        <p className="text-gray-400">
          Automatically schedule meetings with qualified leads.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 p-6 bg-zinc-900">
        <h3 className="text-xl font-semibold mb-3">
          Lead Qualification
        </h3>
        <p className="text-gray-400">
          Filter and qualify leads before they reach your sales team.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 p-6 bg-zinc-900">
        <h3 className="text-xl font-semibold mb-3">
          Customer Support AI
        </h3>
        <p className="text-gray-400">
          Answer customer questions 24/7 using intelligent AI assistants.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 p-6 bg-zinc-900">
        <h3 className="text-xl font-semibold mb-3">
          Workflow Automation
        </h3>
        <p className="text-gray-400">
          Connect your apps and automate repetitive business processes.
        </p>
      </div>
    </div>
  </div>
</section>
<section id="services" className="bg-black py-20 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-4xl font-bold mb-4">
      Why Choose Faizan Systems?
    </h2>

    <p className="text-gray-400 mb-12">
      We don't just build automations—we build systems that help businesses save time, reduce costs, and grow.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-zinc-900 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-blue-500">24/7</h3>
        <p className="mt-3 text-gray-300">
          AI works around the clock without breaks.
        </p>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-blue-500">90%+</h3>
        <p className="mt-3 text-gray-300">
          Reduce repetitive manual work.
        </p>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-blue-500">Fast Setup</h3>
        <p className="mt-3 text-gray-300">
          Most automations are delivered in just a few days.
        </p>
      </div>

    </div>
  </div>
</section>
<section id="about" className="bg-zinc-950 py-20 px-6">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    <video
  controls
  autoPlay
  muted
  loop
  playsInline
  className="w-full rounded-2xl shadow-xl"
>
  <source src="/intro video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

    <div>
      <h2 className="text-4xl font-bold mb-6">
        Meet Faizan
      </h2>

      <p className="text-gray-300 leading-8 mb-6">
        I'm Faizan, founder of Faizan Systems. I help businesses automate repetitive tasks using AI and workflow automation so they can save time, reduce costs, and focus on growth.
      </p>
<a
  href="https://wa.me/923217619048?text=I'm%20interested%20in%20Custom%20AI%20Solutions"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
>
  Get started!
</a>
      
    </div>

  </div>
</section>
{/* Automation Solutions */}
<section id="solutions" className="bg-black py-24 px-6">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <p className="text-blue-500 font-semibold uppercase tracking-widest">
        Solutions We Build
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        AI Automation Solutions
      </h2>

      <p className="mt-6 mx-auto max-w-2xl text-gray-400 text-lg">
        Every business is different. Choose the solution that best fits your needs
        or request a custom AI automation system.
      </p>
    </div>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {/* Starter */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 overflow-hidden">

        <img
  src="/simple lead capture.png"
  alt="Lead Generation System"
  className="w-full rounded-2xl shadow-xl"
/>

        <div className="p-8">

          <h3 className="text-3xl font-bold">
            Starter
          </h3>

          <p className="mt-2 text-blue-500 font-semibold">
            Starting at $50
          </p>

          <ul className="mt-8 space-y-3 text-gray-300">
            <li>✓ Lead Form Automation</li>
            <li>✓ Google Sheets</li>
            <li>✓ Email Notifications</li>
            <li>✓ Basic AI Workflow</li>
            <li>✓ 7 Days Support</li>
          </ul>

          <a
  href="https://wa.me/923217619048?text=I'm%20interested%20in%20your%20Starter%20package"
  target="_blank"
  rel="noopener noreferrer"
  className="block w-full rounded-xl bg-green-600 py-3 text-center font-semibold hover:bg-green-700"
>
  Contact on WhatsApp
</a>

        </div>
      </div>

      {/* Standard */}

      <div className="rounded-3xl border-2 border-blue-600 bg-zinc-900 overflow-hidden">

       <img
  src="/lead capture 2.png"
  alt="Lead Generation System"
  className="w-full rounded-2xl shadow-xl"
/> 

        <div className="p-8">

          <div className="mb-4 inline-block rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold">
            Most Popular
          </div>

          <h3 className="text-3xl font-bold">
            Standard
          </h3>

          <p className="mt-2 text-blue-500 font-semibold">
            Starting at $150+
          </p>

          <ul className="mt-8 space-y-3 text-gray-300">
            <li>✓ CRM Integration</li>
            <li>✓ WhatsApp Automation</li>
            <li>✓ Lead Qualification</li>
            <li>✓ Appointment Booking</li>
            <li>✓ 14 Days Support</li>
          </ul>

         <a
  href="https://wa.me/923217619048?text=I'm%20interested%20in%20your%20Standard%20package"
  target="_blank"
  rel="noopener noreferrer"
  className="block w-full rounded-xl bg-green-600 py-3 text-center font-semibold hover:bg-green-700"
>
  Contact on WhatsApp
</a>

        </div>
      </div>

      {/* Premium */}

      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 overflow-hidden">

        <img
  src="/ai powered 3.png"
  alt="Lead Generation System"
  className="w-full rounded-2xl shadow-xl"
/>
        

        <div className="p-8">

          <h3 className="text-3xl font-bold">
            Premium
          </h3>

          <p className="mt-2 text-blue-500 font-semibold">
            Starting at $400+
          </p>

          <ul className="mt-8 space-y-3 text-gray-300">
            <li>✓ Complete AI System</li>
            <li>✓ OpenAI Integration</li>
            <li>✓ CRM + WhatsApp</li>
            <li>✓ Dashboard</li>
            <li>✓ 30 Days Priority Support</li>
          </ul>

          <a
  href="https://wa.me/923217619048?text=I'm%20interested%20in%20your%20Premium%20package"
  target="_blank"
  rel="noopener noreferrer"
  className="block w-full rounded-xl bg-green-600 py-3 text-center font-semibold hover:bg-green-700"
>
  Contact on WhatsApp
</a>

        </div>
      </div>

    </div>

    {/* Custom Solution */}

    <div className="mt-16 rounded-3xl bg-zinc-900 p-12 text-center">

      <h3 className="text-4xl font-bold">
        Need a Custom AI Solution?
      </h3>

      <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
      </p>

     <a
  href="https://wa.me/923217619048?text=I'm%20interested%20in%20Custom%20AI%20Solutions"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
>
  Contact now!
</a>

    </div>

  </div>
</section>
{/* Testimonials */}
<section className="bg-zinc-950 py-24 px-6">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <p className="text-blue-500 font-semibold uppercase tracking-widest">
        Testimonials
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        What Clients Say
      </h2>

      <p className="mt-6 mx-auto max-w-2xl text-gray-400 text-lg">
        Businesses trust Faizan Systems to build reliable AI automations
        that save time and improve efficiency.
      </p>
    </div>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {/* Testimonial 1 */}
      <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8">
        <div className="mb-6 text-yellow-400 text-xl">
          ★★★★★
        </div>

        <p className="text-gray-300 leading-8">
          "Faizan Systems automated our lead management process and saved our team hours every week. The workflow was clean, reliable, and exactly what we needed."
        </p>

        <div className="mt-8">
          <h4 className="font-bold text-lg">
            John Smith
          </h4>

          <p className="text-gray-500">
            Dental Clinic Owner
          </p>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8">
        <div className="mb-6 text-yellow-400 text-xl">
          ★★★★★
        </div>

        <p className="text-gray-300 leading-8">
          "The AI appointment booking system reduced manual work significantly. Communication was excellent and delivery was fast."
        </p>

        <div className="mt-8">
          <h4 className="font-bold text-lg">
            Sarah Williams
          </h4>

          <p className="text-gray-500">
            Marketing Agency
          </p>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8">
        <div className="mb-6 text-yellow-400 text-xl">
          ★★★★★
        </div>

        <p className="text-gray-300 leading-8">
          "Professional, responsive, and highly skilled. Our business now runs much smoother thanks to the custom AI automation."
        </p>

        <div className="mt-8">
          <h4 className="font-bold text-lg">
            Michael Brown
          </h4>

          <p className="text-gray-500">
            Business Consultant
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
{/* FAQ */}
<section className="bg-black py-24 px-6">
  <div className="mx-auto max-w-5xl">

    <div className="text-center">
      <p className="text-blue-500 font-semibold uppercase tracking-widest">
        Frequently Asked Questions
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        Got Questions?
      </h2>

      <p className="mt-6 text-lg text-gray-400">
        Here are some of the most common questions clients ask before working with Faizan Systems.
      </p>
    </div>

    <div className="mt-16 space-y-6">

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h3 className="text-2xl font-semibold">
          What businesses do you work with?
        </h3>

        <p className="mt-4 text-gray-400 leading-8">
          We work with service businesses including dentists, agencies, consultants,
          real estate professionals and other companies looking to automate repetitive tasks.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h3 className="text-2xl font-semibold">
          How long does an automation take?
        </h3>

        <p className="mt-4 text-gray-400 leading-8">
          Most projects are completed within 3–7 business days depending on complexity.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h3 className="text-2xl font-semibold">
          Which tools do you use?
        </h3>

        <p className="mt-4 text-gray-400 leading-8">
          We build automations using n8n, OpenAI, Twilio, Google Workspace,
          CRMs, APIs and many other modern automation platforms.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h3 className="text-2xl font-semibold">
          Can you build custom AI workflows?
        </h3>

        <p className="mt-4 text-gray-400 leading-8">
          Absolutely. Every business is unique, so we can build custom AI automation
          solutions tailored to your workflow.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h3 className="text-2xl font-semibold">
          Do you provide support after delivery?
        </h3>

        <p className="mt-4 text-gray-400 leading-8">
          Yes. Every package includes post-delivery support, and Premium clients
          receive priority assistance.
        </p>
      </div>

    </div>

  </div>
</section>
{/* Contact */}
<section id="contact" className="bg-zinc-950 py-24 px-6">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <p className="text-blue-500 font-semibold uppercase tracking-widest">
        Contact
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        Let's Build Something Amazing Together
      </h2>

      <p className="mt-6 mx-auto max-w-2xl text-lg text-gray-400">
        Have an automation idea or need a custom AI workflow?
        Send a message and I'll get back to you as soon as possible.
      </p>
    </div>

    <div className="mt-16 grid gap-12 lg:grid-cols-2">

      
      {/* Contact Information */}

      <div>

        <h3 className="text-4xl font-bold">
          Get In Touch
        </h3>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          Whether you need lead generation, AI appointment booking,
          customer support automation or a complete AI workflow,
          Faizan Systems is ready to help your business grow.
        </p>

        <div className="mt-10 space-y-8">

          <div>
            <p className="text-gray-500">
              Business Email
            </p>

            <h4 className="text-xl font-semibold">
              faizan@faizansystems.com
            </h4>
          </div>

          <div>
            <p className="text-gray-500">
              Website
            </p>

            <h4 className="text-xl font-semibold">
              www.faizansystems.com
            </h4>
          </div>

          <div>
            <p className="text-gray-500">
              Availability
            </p>

            <h4 className="text-xl font-semibold">
              Monday – Saturday
            </h4>
          </div>

        </div>

        <button className="mt-10 rounded-xl bg-green-600 px-10 py-4 font-semibold hover:bg-green-700 transition">
          Chat on WhatsApp
        </button>

      </div>

    </div>

  </div>
</section>
{/* Footer */}
<footer className="bg-black border-t border-zinc-800 py-16 px-6">
  <div className="mx-auto max-w-7xl grid gap-12 md:grid-cols-4">

    {/* Brand */}
    <div>
      <h2 className="text-3xl font-bold">
        Faizan Systems
      </h2>

      <p className="mt-4 text-gray-400 leading-7">
        Helping businesses grow with powerful AI Automation solutions,
        lead generation, appointment booking and workflow automation.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-xl font-semibold">
        Quick Links
      </h3>

      <ul className="mt-5 space-y-3 text-gray-400">
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Meet Faizan</a></li>
        <li><a href="#">Solutions</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    {/* Services */}
    <div>
      <h3 className="text-xl font-semibold">
        Services
      </h3>

      <ul className="mt-5 space-y-3 text-gray-400">
        <li>AI Automation</li>
        <li>Lead Qualification</li>
        <li>Appointment Booking</li>
        <li>Customer Support AI</li>
        <li>Workflow Automation</li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-xl font-semibold">
        Contact
      </h3>

      <div className="mt-5 space-y-4 text-gray-400">
        <p>📧 faizan@faizansystems.com</p>
        <p>🌐 www.faizansystems.com</p>
        <p>📍 Pakistan</p>
      </div>
    </div>

  </div>

  <div className="mt-16 border-t border-zinc-800 pt-8 text-center text-gray-500">
    © 2026 Faizan Systems. All Rights Reserved.
  </div>
</footer>
{/* Floating WhatsApp Button */}
<a
  href="https://wa.me/923217619048"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl shadow-2xl hover:scale-110 transition"
>
  💬
</a>
    </main>
  );
}