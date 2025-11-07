import Image from "next/image";

const highlights = [
  {
    title: "दयालुता",
    description:
      "किसान ने अनजान कबूतर की मदद की क्योंकि उसे लगा कि यही सही काम है।"
  },
  {
    title: "कृतज्ञता",
    description:
      "कबूतर ने खतरे को देखा और किसान पर पानी गिराकर उसे साँप से बचाया।"
  },
  {
    title: "सीख",
    description: "नेकी कभी बेकार नहीं जाती—अच्छा काम हमेशा लौटकर आता है।"
  }
];

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__tag">कहानी</span>
          <h1>नेकी का प्रतिफल</h1>
          <p>
            एक किसान, एक कबूतर और एक साँप—तीनों ने मिलकर हमें याद दिलाया कि
            अच्छे कर्म हमेशा लौटते हैं। यह कहानी केवल खेतों में घटित घटना नहीं,
            बल्कि जीवन का एक अहम सबक भी है।
          </p>
        </div>
        <div className="hero__art">
          <div className="art__sun" />
          <Image
            src="/farmer.svg"
            alt="हल चलाता किसान"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 400px"
            className="art__image"
          />
        </div>
      </section>

      <section className="story">
        <figure className="story__card">
          <blockquote>
            <p>
              एक दिन एक किसान खेत में हल चला रहा था। तभी उसने देखा कि एक कबूतर
              जाल में फँसा हुआ है। किसान ने तुरंत जाकर उसे आज़ाद कर दिया। अगले
              दिन किसान कुएँ के पास आराम कर रहा था, तभी एक साँप उसकी तरफ रेंगता
              हुआ आया। कबूतर ने यह देखा और उड़कर किसान के सिर पर पानी गिराया।
              किसान जाग गया और साँप को भगा दिया। किसान मुस्कुराया — “नेकी कभी
              बेकार नहीं जाती!”
            </p>
          </blockquote>
          <figcaption>
            🕊️🌾 <span>ग्रामीण जीवन से प्रेरित लघु कथा</span>
          </figcaption>
        </figure>
      </section>

      <section className="highlights">
        {highlights.map((item) => (
          <article key={item.title} className="highlight">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section className="cta">
        <div>
          <h2>आज आप किसकी मदद करेंगे?</h2>
          <p>
            छोटी सी नेकी भी किसी का जीवन बदल सकती है। अगले अवसर पर मदद के लिए
            हाथ बढ़ाइए।
          </p>
        </div>
        <a className="cta__button" href="#share">
          कहानी साझा करें
        </a>
      </section>

      <footer id="share" className="footer">
        <p>
          कहानी पसंद आई? अपने दोस्तों और परिवार के साथ यह संदेश साझा करें ताकि
          नेकी की यह कड़ी आगे बढ़ती रहे।
        </p>
        <div className="share">
          <a
            href="https://twitter.com/intent/tweet?text=%E0%A4%A8%E0%A5%87%E0%A4%95%E0%A5%80%20%E0%A4%95%E0%A4%BE%20%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A4%E0%A4%BF%E0%A4%AB%E0%A4%B2%20%E0%A4%95%E0%A5%80%20%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A5%87%E0%A4%B0%E0%A4%A3%E0%A4%BE%E0%A4%A6%E0%A4%BE%E0%A4%AF%E0%A4%95%20%E0%A4%95%E0%A4%B9%E0%A4%BE%E0%A4%A8%E0%A5%80%20%E0%A4%A1%E0%A4%BE%E0%A4%B2%E0%A5%87%E0%A4%82%20%E0%A4%AF%E0%A4%B9%E0%A4%BE%E0%A4%82%3A%20https%3A%2F%2Fagentic-29cde875.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            शेयर करें
          </a>
        </div>
      </footer>
    </main>
  );
}
