const socialLinks = [
  { label: "Instagram", icon: "/assets/images/insta.png" },
  { label: "YouTube", icon: "/assets/images/youtube.png" },
  { label: "Twitter", icon: "/assets/images/twitter.png" },
];

export default function ContactInfoSection() {
  return (
    <section className="relative mb-[70px] bg-accent">
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 hidden h-full w-[45%] bg-white md:block"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-center md:grid-cols-2">
          <div className="py-[60px] text-white md:py-[100px]">
            <h2 className="mb-5 text-[26px] font-semibold md:mb-[35px] md:text-[35px]">
              Our
              <br className="hidden md:inline" /> contacts
            </h2>
            <p className="max-w-[500px]">
              For any question, you can reach us by phone or, if you prefer,
              leave a message through our form. We will reply within 24 hours.
            </p>

            <div className="mt-[35px]">
              {/* Placeholder contact details from the old site. Replace them. */}
              <a
                href="tel:+351910000000"
                className="block text-base font-bold md:font-normal"
              >
                +351 910 000 000
              </a>
              <a
                href="mailto:info@mail.com"
                className="block text-base font-bold md:font-normal"
              >
                info@mail.com
              </a>
            </div>

            <ul className="m-0 mt-10 flex list-none gap-[15px] p-0">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href="#" aria-label={link.label}>
                    <img src={link.icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pb-[60px] md:py-0 md:pb-0">
            <img
              src="/assets/images/contact-img.png"
              alt="Hunters in the field"
              className="block w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
