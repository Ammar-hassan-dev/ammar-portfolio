import CertificateCard from "../cards/CertificateCard";
import { certificates } from "../../data/portfolio";

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="py-20 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <h2 className="text-5xl font-bold text-white">
            Certificates
          </h2>

          <p className="text-gray-400 mt-4">
            Internships and Professional Certifications
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((certificate) => (

            <CertificateCard
              key={certificate.company}
              certificate={certificate}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Certificates;