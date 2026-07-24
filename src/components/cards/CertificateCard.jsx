const CertificateCard = ({ certificate }) => {
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2">

      <img
        src={certificate.image}
        alt={certificate.company}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold text-white">
          {certificate.company}
        </h3>

        <p className="text-cyan-400 mt-2">
          {certificate.title}
        </p>

        <p className="text-gray-400 mt-3">
          Status : {certificate.status}
        </p>

        <a
          href={certificate.certificate}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-5 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg text-white"
        >
          View Certificate
        </a>

      </div>

    </div>
  );
};

export default CertificateCard;