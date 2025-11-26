export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 max-w-4xl">
      <div className="prose prose-slate max-w-none">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight font-serif text-[#7a0000] mb-6">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing and using Naeku's Kitchen website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">2. Services Provided</h2>
          <p className="text-muted-foreground mb-4">
            Naeku's Kitchen provides the following services:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
            <li>Weekly meal preparation and delivery</li>
            <li>Custom meal requests</li>
            <li>Event catering services</li>
            <li>Online ordering and delivery</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">3. Orders and Payment</h2>
          <p className="text-muted-foreground mb-4">
            All orders are subject to availability. We reserve the right to refuse or cancel any order at our discretion. Payment must be made in full at the time of ordering unless otherwise agreed upon. We accept various payment methods as displayed on our website.
          </p>
          <p className="text-muted-foreground mb-4">
            Prices are quoted in Kenyan Shillings (KES) and are subject to change without notice. All prices include applicable taxes unless otherwise stated.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">4. Delivery</h2>
          <p className="text-muted-foreground mb-4">
            We deliver countrywide within Kenya. Delivery times are estimates and may vary based on location, weather conditions, and other factors beyond our control. We are not liable for delays in delivery.
          </p>
          <p className="text-muted-foreground mb-4">
            Delivery fees may apply and will be clearly displayed at checkout. You are responsible for providing accurate delivery information. We are not responsible for failed deliveries due to incorrect address information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">5. Cancellations and Refunds</h2>
          <p className="text-muted-foreground mb-4">
            Orders may be cancelled up to 24 hours before the scheduled delivery or preparation time. Cancellations made less than 24 hours before may be subject to a cancellation fee.
          </p>
          <p className="text-muted-foreground mb-4">
            Refunds will be processed according to our refund policy. If you are not satisfied with your order, please contact us within 24 hours of delivery. Refunds are at our discretion and may be issued as store credit or original payment method.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">6. Food Safety and Allergies</h2>
          <p className="text-muted-foreground mb-4">
            While we take every precaution to ensure food safety, customers with food allergies or dietary restrictions must inform us at the time of ordering. We cannot guarantee that our kitchen is free from allergens.
          </p>
          <p className="text-muted-foreground mb-4">
            We are not liable for any allergic reactions or health issues arising from consumption of our products if we were not informed of specific allergies or dietary requirements.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">7. Custom Requests and Event Catering</h2>
          <p className="text-muted-foreground mb-4">
            Custom meal requests and event catering require advance notice. We will provide a quote and timeline upon receiving your request. A deposit may be required for large orders or events.
          </p>
          <p className="text-muted-foreground mb-4">
            Changes to custom orders or event details must be communicated at least 48 hours before the scheduled date. Last-minute changes may incur additional fees or may not be accommodated.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">8. User Accounts</h2>
          <p className="text-muted-foreground mb-4">
            You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
          </p>
          <p className="text-muted-foreground mb-4">
            We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activity.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">9. Intellectual Property</h2>
          <p className="text-muted-foreground mb-4">
            All content on this website, including text, graphics, logos, images, and software, is the property of Naeku's Kitchen and is protected by copyright and trademark laws.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">10. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-4">
            To the maximum extent permitted by law, Naeku's Kitchen shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">11. Changes to Terms</h2>
          <p className="text-muted-foreground mb-4">
            We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to this page. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">12. Contact Information</h2>
          <p className="text-muted-foreground mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <ul className="list-none space-y-2 text-muted-foreground">
            <li>Phone: +254 723 320 742</li>
            <li>Email: info@naekuskitchen.com</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

